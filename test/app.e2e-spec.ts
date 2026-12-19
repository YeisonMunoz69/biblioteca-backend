import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppController } from '../src/app.controller';

// Comprueba las rutas de estado sin abrir conexiones ni escribir datos de prueba.
describe('Estado de la API (HTTP)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      controllers: [AppController],
    }).compile();
    app = module.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /api devuelve la identidad del servicio', async () => {
    const { body } = await request(app.getHttpServer()).get('/api').expect(200);
    expect(body.status).toBe('ok');
    expect(body.message).toContain('Biblioteca API');
  });

  it('GET /api/health informa el estado del proceso', async () => {
    const { body } = await request(app.getHttpServer())
      .get('/api/health')
      .expect(200);
    expect(body.status).toBe('healthy');
    expect(body.uptime).toBeGreaterThanOrEqual(0);
    expect(Date.parse(body.timestamp)).toBeGreaterThan(0);
  });
});
