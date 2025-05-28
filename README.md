# Sistema de Gestión de Biblioteca Universitaria

Este proyecto implementa un sistema de gestión completo para una biblioteca universitaria, utilizando NestJS como backend y Oracle 18c como base de datos.

## Requisitos previos

- Node.js (v14 o superior)
- Docker y Docker Compose
- Oracle Instant Client (para conexiones a Oracle DB)

## Instalación

1. Clonar el repositorio:
  ```bash
  git clone https://github.com/YeisonMunoz69/biblioteca-backend
  cd biblioteca-api
  
2. Instalar dependencias:
  npm install

3. Configurar variables de entorno:
  cp .env.example .env
  # Configuración de Oracle
    ORACLE_USER=system
    ORACLE_PASSWORD=oracle
    ORACLE_CONNECTION_STRING=localhost:1521/XEPDB1
    ORACLE_CLIENT_PATH=/path/to/oracle/client/lib

    # Configuración de JWT
    JWT_SECRET=clave_secreta_para_jwt_Ultra_Re_Contra_Secreta
    JWT_EXPIRATION=86400

    # Configuración de servidor
    PORT=3000

4. Iniciar la base de datos Oracle con Docker, una sola vez por proyecto:
  docker-compose up -d
  # Este comando ejecutará tu script directamente en la base de datos si usas MACOS
  docker exec -it Oracle18C sqlplus system/oracle@//localhost:1521/XEPDB1 @/opt/oracle/scripts/startup/01_init.sql

5. Iniciar el servidor de desarrollo:
  npm run start:dev
