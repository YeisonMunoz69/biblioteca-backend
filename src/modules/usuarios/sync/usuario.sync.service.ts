import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { EventBusService } from '../../../common/events/event-bus.service';
import { UsuarioRepository } from '../repositories/usuario.repository';
import { UsuarioDocument } from '../schemas/usuario.schema';
import { PrestamoRepository } from '../../prestamos/repositories/prestamo.repository';

@Injectable()
export class UsuarioSyncService implements OnModuleInit {
  constructor(
    private readonly eventBus: EventBusService,
    private readonly usuarioRepository: UsuarioRepository,
    private readonly prestamoRepository: PrestamoRepository,
    @InjectModel(UsuarioDocument.name)
    private usuarioModel: Model<UsuarioDocument>,
  ) {}

  onModuleInit() {
    // Suscribirse a eventos de usuario
    this.eventBus.subscribe('usuario.created', (data) =>
      this.handleUsuarioCreated(data),
    );
    this.eventBus.subscribe('usuario.updated', (data) =>
      this.handleUsuarioUpdated(data),
    );
    this.eventBus.subscribe('usuario.deleted', (data) =>
      this.handleUsuarioDeleted(data),
    );

    // Suscribirse a eventos de préstamo para mantener las estadísticas actualizadas
    this.eventBus.subscribe('prestamo.created', (data) =>
      this.handlePrestamoCreated(data),
    );
    this.eventBus.subscribe('prestamo.updated', (data) =>
      this.handlePrestamoUpdated(data),
    );
    this.eventBus.subscribe('prestamo.devuelto', (data) =>
      this.handlePrestamoDevuelto(data),
    );

    // Iniciar sincronización completa
    this.syncAll();
  }

  async syncAll() {
    try {
      console.log('Iniciando sincronización completa de usuarios...');

      // Obtener todos los usuarios de Oracle
      const usuarios = await this.usuarioRepository.find({
        relations: ['prestamos'],
      });

      // Sincronizar cada usuario
      for (const usuario of usuarios) {
        await this.syncUsuario(usuario);
      }

      console.log(`Sincronización completa: ${usuarios.length} usuarios`);
    } catch (error) {
      console.error('Error en sincronización completa de usuarios:', error);
    }
  }

  async syncUsuario(usuario: any) {
    try {
      // Obtener préstamos activos
      const prestamosActivos =
        await this.prestamoRepository.findPrestamosActivosByUsuario(usuario.id);
      const prestamosAtrasados =
        await this.prestamoRepository.findPrestamosAtrasadosByUsuario(
          usuario.id,
        );

      const existingUser = await this.usuarioModel.findOne({
        email: usuario.email,
        id: { $ne: usuario.id }, // No es igual al ID actual
      });

      if (existingUser) {
        console.warn(
          `Email duplicado detectado: ${usuario.email}. Usuario ID: ${usuario.id}, Usuario existente ID: ${existingUser.id}`,
        );

        // Opción 1: Modificar el email para hacerlo único
        const uniqueEmail = `${usuario.email}#${usuario.id}`;
        console.warn(
          `Modificando email a: ${uniqueEmail} para evitar duplicación`,
        );

        // Opción 2: Actualizar por ID, ignorando la restricción de unicidad del email
        await this.usuarioModel.findOneAndUpdate(
          { id: usuario.id },
          {
            // ... otros campos ...
            email: uniqueEmail, // Usar email modificado
            // ... resto de campos ...
          },
          { upsert: true, new: true },
        );
      } else {
        // No hay duplicados, actualizar normalmente
        await this.usuarioModel.findOneAndUpdate(
          { id: usuario.id },
          {
            // ... campos del usuario ...
          },
          { upsert: true, new: true },
        );
      }

      // Calcular estadísticas
      const estadisticas = {
        totalPrestamos: usuario.prestamos?.length || 0,
        prestamosActivos: prestamosActivos.length,
        prestamosVencidos: prestamosAtrasados.length,
        ultimaActividad: new Date(),
      };

      // Crear o actualizar documento en MongoDB
      await this.usuarioModel.findOneAndUpdate(
        { id: usuario.id },
        {
          id: usuario.id,
          nombre: usuario.nombre,
          apellido: usuario.apellido,
          email: usuario.email,
          telefono: usuario.telefono,
          tipoUsuario: usuario.tipoUsuario,
          fechaRegistro: usuario.fechaRegistro,
          nombreCompleto: `${usuario.nombre} ${usuario.apellido}`,
          prestamosActivos: prestamosActivos,
          historialPrestamos: usuario.prestamos,
          estadisticas,
        },
        { upsert: true, new: true },
      );

      return true;
    } catch (error) {
      console.error(`Error sincronizando usuario ID ${usuario.id}:`, error);
      return false;
    }
  }

  // Handlers para eventos

  async handleUsuarioCreated(data: any) {
    const usuario = await this.usuarioRepository.findOne({
      where: { id: data.id },
      relations: ['prestamos'],
    });

    if (usuario) {
      await this.syncUsuario(usuario);
    }
  }

  async handleUsuarioUpdated(data: any) {
    const usuario = await this.usuarioRepository.findOne({
      where: { id: data.id },
      relations: ['prestamos'],
    });

    if (usuario) {
      await this.syncUsuario(usuario);
    }
  }

  async handleUsuarioDeleted(data: any) {
    await this.usuarioModel.deleteOne({ id: data.id });
  }

  async handlePrestamoCreated(data: any) {
    const usuario = await this.usuarioRepository.findOne({
      where: { id: data.usuarioId },
      relations: ['prestamos'],
    });

    if (usuario) {
      await this.syncUsuario(usuario);
    }
  }

  async handlePrestamoUpdated(data: any) {
    const usuario = await this.usuarioRepository.findOne({
      where: { id: data.usuarioId },
      relations: ['prestamos'],
    });

    if (usuario) {
      await this.syncUsuario(usuario);
    }
  }

  async handlePrestamoDevuelto(data: any) {
    const usuario = await this.usuarioRepository.findOne({
      where: { id: data.usuarioId },
      relations: ['prestamos'],
    });

    if (usuario) {
      await this.syncUsuario(usuario);
    }
  }
}
