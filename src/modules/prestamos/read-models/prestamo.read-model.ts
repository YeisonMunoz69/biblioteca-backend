import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PrestamoDocument } from '../schemas/prestamo.schema';

@Injectable()
export class PrestamoReadModel {
  constructor(
    @InjectModel(PrestamoDocument.name)
    private prestamoModel: Model<PrestamoDocument>,
  ) {}

  async findAll(): Promise<PrestamoDocument[]> {
    return this.prestamoModel.find().exec();
  }

  async findOne(id: number): Promise<PrestamoDocument> {
    return this.prestamoModel.findOne({ id }).exec();
  }

  async findByUsuario(usuarioId: number): Promise<PrestamoDocument[]> {
    return this.prestamoModel
      .find({ usuarioId })
      .sort({ fechaPrestamo: -1 })
      .exec();
  }

  async findByEjemplar(ejemplarId: number): Promise<PrestamoDocument[]> {
    return this.prestamoModel
      .find({ ejemplarId })
      .sort({ fechaPrestamo: -1 })
      .exec();
  }

  async findByEstado(estado: string): Promise<PrestamoDocument[]> {
    return this.prestamoModel
      .find({ estado })
      .sort({ fechaPrestamo: -1 })
      .exec();
  }

  async findPrestamosActivos(): Promise<PrestamoDocument[]> {
    return this.prestamoModel
      .find({ estado: 'activo' })
      .sort({ fechaDevolucionPrevista: 1 })
      .exec();
  }

  async findPrestamosAtrasados(): Promise<PrestamoDocument[]> {
    return this.prestamoModel
      .find({ estado: 'atrasado' })
      .sort({ fechaDevolucionPrevista: 1 })
      .exec();
  }

  async findPrestamosActivosByUsuario(
    usuarioId: number,
  ): Promise<PrestamoDocument[]> {
    return this.prestamoModel
      .find({ usuarioId, estado: 'activo' })
      .sort({ fechaDevolucionPrevista: 1 })
      .exec();
  }

  async findPrestamosAtrasadosByUsuario(
    usuarioId: number,
  ): Promise<PrestamoDocument[]> {
    return this.prestamoModel
      .find({ usuarioId, estado: 'atrasado' })
      .sort({ fechaDevolucionPrevista: 1 })
      .exec();
  }

  async findPrestamosPorVencer(
    diasMargen: number,
  ): Promise<PrestamoDocument[]> {
    const hoy = new Date();
    const fechaLimite = new Date();
    fechaLimite.setDate(hoy.getDate() + diasMargen);

    return this.prestamoModel
      .find({
        estado: 'activo',
        fechaDevolucionPrevista: {
          $gte: hoy,
          $lte: fechaLimite,
        },
      })
      .sort({ fechaDevolucionPrevista: 1 })
      .exec();
  }

  async findPrestamosPorLibro(libroId: number): Promise<PrestamoDocument[]> {
    return this.prestamoModel
      .find({ 'ejemplar.libro.id': libroId })
      .sort({ fechaPrestamo: -1 })
      .exec();
  }

  async calcularEstadisticasPrestamos(): Promise<any> {
    const hoy = new Date();

    // Agregar el día de hoy y establecer a las 00:00:00
    const inicioHoy = new Date(hoy);
    inicioHoy.setHours(0, 0, 0, 0);

    // Agregar el día de hoy y establecer a las 23:59:59
    const finHoy = new Date(hoy);
    finHoy.setHours(23, 59, 59, 999);

    // Hace 7 días
    const hace7Dias = new Date(hoy);
    hace7Dias.setDate(hoy.getDate() - 7);
    hace7Dias.setHours(0, 0, 0, 0);

    // Hace 30 días
    const hace30Dias = new Date(hoy);
    hace30Dias.setDate(hoy.getDate() - 30);
    hace30Dias.setHours(0, 0, 0, 0);

    // Realizar consultas para estadísticas
    const [
      totalPrestamos,
      prestamosActivos,
      prestamosAtrasados,
      prestamosDevueltos,
      prestamosHoy,
      prestamosUltimos7Dias,
      prestamosUltimos30Dias,
    ] = await Promise.all([
      this.prestamoModel.countDocuments(),
      this.prestamoModel.countDocuments({ estado: 'activo' }),
      this.prestamoModel.countDocuments({ estado: 'atrasado' }),
      this.prestamoModel.countDocuments({ estado: 'devuelto' }),
      this.prestamoModel.countDocuments({
        fechaPrestamo: { $gte: inicioHoy, $lte: finHoy },
      }),
      this.prestamoModel.countDocuments({
        fechaPrestamo: { $gte: hace7Dias },
      }),
      this.prestamoModel.countDocuments({
        fechaPrestamo: { $gte: hace30Dias },
      }),
    ]);

    // Obtener libros más prestados (top 5)
    const librosMasPrestados = await this.prestamoModel.aggregate([
      {
        $group: {
          _id: '$ejemplar.libro.id',
          titulo: { $first: '$ejemplar.libro.titulo' },
          isbn: { $first: '$ejemplar.libro.isbn' },
          totalPrestamos: { $sum: 1 },
        },
      },
      { $sort: { totalPrestamos: -1 } },
      { $limit: 5 },
    ]);

    // Obtener usuarios con más préstamos activos (top 5)
    const usuariosConMasPrestamos = await this.prestamoModel.aggregate([
      { $match: { estado: { $in: ['activo', 'atrasado'] } } },
      {
        $group: {
          _id: '$usuario.id',
          nombre: { $first: '$usuario.nombre' },
          apellido: { $first: '$usuario.apellido' },
          email: { $first: '$usuario.email' },
          totalPrestamos: { $sum: 1 },
        },
      },
      { $sort: { totalPrestamos: -1 } },
      { $limit: 5 },
    ]);

    return {
      totalPrestamos,
      prestamosActivos,
      prestamosAtrasados,
      prestamosDevueltos,
      prestamosHoy,
      prestamosUltimos7Dias,
      prestamosUltimos30Dias,
      librosMasPrestados,
      usuariosConMasPrestamos,
    };
  }
}
