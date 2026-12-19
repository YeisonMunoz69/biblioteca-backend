import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { PrestamoService } from './prestamo.service';
import { PrestamoRepository } from './repositories/prestamo.repository';
import { PrestamoReadModel } from './read-models/prestamo.read-model';
import { EventBusService } from '../../common/events/event-bus.service';

describe('Ciclo del préstamo', () => {
  const oracle = {
    create: jest.fn((datos) => datos),
    save: jest.fn(),
    update: jest.fn(),
    findOneBy: jest.fn(),
  };
  const consultas = { findOne: jest.fn() };
  const eventos = { publish: jest.fn() };
  const servicio = new PrestamoService(
    oracle as unknown as PrestamoRepository,
    consultas as unknown as PrestamoReadModel,
    eventos as unknown as EventBusService,
  );
  const ids = { id: 12, usuarioId: 1, ejemplarId: 6 };
  const abierto = {
    ...ids,
    estado: 'activo',
    fechaDevolucionPrevista: new Date('2026-05-08'),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    oracle.findOneBy.mockResolvedValue(abierto);
    oracle.update.mockResolvedValue({ affected: 1 });
  });

  it('recupera el vencimiento calculado en Oracle y publica los tres identificadores', async () => {
    oracle.save.mockResolvedValue({ id: ids.id });
    const prestamo = await servicio.create({ usuarioId: 1, ejemplarId: 6 });
    expect(prestamo).toEqual(abierto);
    expect(eventos.publish).toHaveBeenCalledWith(
      expect.objectContaining({ name: 'prestamo.created', data: ids }),
    );
  });

  it.each([20001, 20002])(
    'traduce el conflicto Oracle %i sin publicar cambios',
    async (errorNum) => {
      oracle.save.mockRejectedValueOnce({ driverError: { errorNum } });
      await expect(
        servicio.create({ usuarioId: 1, ejemplarId: 6 }),
      ).rejects.toThrow(ConflictException);
      expect(eventos.publish).not.toHaveBeenCalled();
    },
  );

  it('devuelve el mismo préstamo mediante una sola actualización en Oracle', async () => {
    const fecha = '2026-05-04';
    oracle.findOneBy.mockResolvedValueOnce({ ...abierto, estado: 'devuelto' });
    const resultado = await servicio.devolverPrestamo(ids.id, {
      fechaDevolucionReal: fecha,
    });
    expect(oracle.update).toHaveBeenCalledTimes(1);
    expect(oracle.update).toHaveBeenCalledWith(
      expect.objectContaining({
        id: ids.id,
        fechaDevolucionReal: expect.anything(),
        estado: expect.anything(),
      }),
      { fechaDevolucionReal: new Date(fecha) },
    );
    expect(consultas.findOne).not.toHaveBeenCalled();
    expect(oracle.save).not.toHaveBeenCalled();
    expect(resultado).toMatchObject({ id: ids.id, estado: 'devuelto' });
    expect(eventos.publish).toHaveBeenCalledWith(
      expect.objectContaining({ name: 'prestamo.devuelto', data: ids }),
    );
  });

  it('rechaza una segunda devolución sin duplicar el evento', async () => {
    oracle.update.mockResolvedValueOnce({ affected: 0 });
    oracle.findOneBy.mockResolvedValueOnce({ ...abierto, estado: 'devuelto' });
    await expect(servicio.devolverPrestamo(ids.id, {})).rejects.toThrow(
      BadRequestException,
    );
    expect(eventos.publish).not.toHaveBeenCalled();
  });

  it('distingue un préstamo inexistente de uno devuelto', async () => {
    oracle.update.mockResolvedValueOnce({ affected: 0 });
    oracle.findOneBy.mockResolvedValueOnce(null);
    await expect(servicio.devolverPrestamo(999, {})).rejects.toThrow(
      NotFoundException,
    );
    expect(eventos.publish).not.toHaveBeenCalled();
  });

  it('no libera el ejemplar desde la aplicación si falla la escritura', async () => {
    oracle.update.mockRejectedValueOnce(new Error('falló el historial'));
    await expect(servicio.devolverPrestamo(ids.id, {})).rejects.toThrow(
      'falló el historial',
    );
    expect(oracle.save).not.toHaveBeenCalled();
    expect(eventos.publish).not.toHaveBeenCalled();
  });
});
