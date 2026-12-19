"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventBusService = void 0;
const node_crypto_1 = require("node:crypto");
const common_1 = require("@nestjs/common");
const ioredis_1 = require("@nestjs-modules/ioredis");
const ioredis_2 = require("ioredis");
let EventBusService = class EventBusService {
    constructor(redis) {
        this.redis = redis;
        this.origin = (0, node_crypto_1.randomUUID)();
        this.handlers = new Map();
    }
    async onModuleInit() {
        this.subscriber = new ioredis_2.Redis({
            host: process.env.REDIS_HOST || 'localhost',
            port: parseInt(process.env.REDIS_PORT || '6379', 10),
        });
        await this.subscriber.subscribe('events');
        this.subscriber.on('message', async (channel, message) => {
            if (channel === 'events') {
                try {
                    const event = JSON.parse(message);
                    if (event.origin === this.origin)
                        return;
                    await this.processEvent(event);
                }
                catch (error) {
                    console.error('Error procesando evento:', error);
                }
            }
        });
    }
    onModuleDestroy() {
        this.subscriber?.disconnect();
    }
    async publish(event) {
        event.timestamp = event.timestamp || new Date();
        await this.redis.publish('events', JSON.stringify({ ...event, origin: this.origin }));
        await this.processEvent(event);
    }
    subscribe(eventName, handler) {
        if (!this.handlers.has(eventName)) {
            this.handlers.set(eventName, []);
        }
        this.handlers.get(eventName).push(handler);
    }
    async processEvent(event) {
        const handlers = this.handlers.get(event.name) || [];
        for (const handler of handlers) {
            try {
                await handler(event.data);
            }
            catch (error) {
                console.error(`Error en handler para evento ${event.name}:`, error);
            }
        }
    }
};
exports.EventBusService = EventBusService;
exports.EventBusService = EventBusService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, ioredis_1.InjectRedis)()),
    __metadata("design:paramtypes", [ioredis_2.Redis])
], EventBusService);
//# sourceMappingURL=event-bus.service.js.map