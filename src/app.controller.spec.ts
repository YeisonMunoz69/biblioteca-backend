import { AppController } from './app.controller';

describe('AppController', () => {
  const controller = new AppController();

  it('identifica la API y registra la hora de respuesta', () => {
    const result = controller.getHealth();
    expect(result).toEqual({
      status: 'ok',
      message: 'Biblioteca API está funcionando correctamente!',
      timestamp: expect.any(String),
    });
  });

  it('informa el tiempo de actividad del proceso', () => {
    expect(controller.getHealthCheck()).toEqual({
      status: 'healthy',
      uptime: expect.any(Number),
      timestamp: expect.any(String),
    });
  });
});
