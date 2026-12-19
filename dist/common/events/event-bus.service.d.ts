import { OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { Redis } from 'ioredis';
import { Event } from './event.interface';
type EventHandler = (data: any) => Promise<void> | void;
export declare class EventBusService implements OnModuleInit, OnModuleDestroy {
    private readonly redis;
    private readonly origin;
    private subscriber;
    private handlers;
    constructor(redis: Redis);
    onModuleInit(): Promise<void>;
    onModuleDestroy(): void;
    publish(event: Event): Promise<void>;
    subscribe(eventName: string, handler: EventHandler): void;
    private processEvent;
}
export {};
