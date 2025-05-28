import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHealth(): object {
    return {
      status: 'ok',
      message: 'Biblioteca API está funcionando correctamente!',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('health')
  getHealthCheck(): object {
    return {
      status: 'healthy',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    };
  }
}
