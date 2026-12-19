import { randomUUID } from 'node:crypto';
import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { InjectRedis } from '@nestjs-modules/ioredis';
import { Redis } from 'ioredis';
import { Event } from './event.interface';

// Definir un tipo específico para los manejadores de eventos
type EventHandler = (data: any) => Promise<void> | void;

@Injectable()
export class EventBusService implements OnModuleInit, OnModuleDestroy {
  private readonly origin = randomUUID();
  private subscriber: Redis;
  private handlers: Map<string, EventHandler[]> = new Map();

  constructor(@InjectRedis() private readonly redis: Redis) {}

  async onModuleInit() {
    // Crear una nueva instancia para el suscriptor
    this.subscriber = new Redis({
      host: process.env.REDIS_HOST || 'localhost',
      port: parseInt(process.env.REDIS_PORT || '6379', 10),
    });

    // Suscribirse a eventos
    await this.subscriber.subscribe('events');

    this.subscriber.on('message', async (channel, message) => {
      if (channel === 'events') {
        try {
          const event: Event & { origin?: string } = JSON.parse(message);
          // El emisor ya procesa el evento dentro de publish().
          if (event.origin === this.origin) return;
          await this.processEvent(event);
        } catch (error) {
          console.error('Error procesando evento:', error);
        }
      }
    });
  }

  onModuleDestroy() {
    this.subscriber?.disconnect();
  }

  async publish(event: Event): Promise<void> {
    event.timestamp = event.timestamp || new Date();
    await this.redis.publish(
      'events',
      JSON.stringify({ ...event, origin: this.origin }),
    );

    // Procesar localmente también
    await this.processEvent(event);
  }

  subscribe(eventName: string, handler: EventHandler): void {
    if (!this.handlers.has(eventName)) {
      this.handlers.set(eventName, []);
    }
    this.handlers.get(eventName).push(handler);
  }

  private async processEvent(event: Event): Promise<void> {
    const handlers = this.handlers.get(event.name) || [];
    for (const handler of handlers) {
      try {
        await handler(event.data);
      } catch (error) {
        console.error(`Error en handler para evento ${event.name}:`, error);
      }
    }
  }
}
