import 'dotenv/config';
import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableShutdownHooks();

  const frontendUrl = (
    process.env.FRONTEND_URL ?? 'http://localhost:3000'
  ).replace(/\/$/, '');

  app.enableCors({
    origin: frontendUrl,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  const port = Number(process.env.PORT) || 3001;
  await app.listen(port);
  Logger.log(
    `API LampungTrans berjalan di http://localhost:${port}`,
    'Bootstrap',
  );
}

await bootstrap();