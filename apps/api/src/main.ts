/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */

import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

import { AppModule } from './app/app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const globalPrefix = 'v1';
  app.setGlobalPrefix(globalPrefix);
  const port = process.env.PORT || 3333;

  initSwagger(app);

  await app.listen(port);
  Logger.log(
    `\n*******************\n` +
    `🚀 Application is running on: http://localhost:${port}/${globalPrefix}\n` +
    `📖 OpenAPI Docs (Swagger): http://localhost:${port}` +
    `\n*******************`
  );
}

function initSwagger(app) {
  const config = new DocumentBuilder()
    .setBasePath('http://api.easy-open.com')
    .setTitle('EasyOpen.app API')
    .setDescription('API Documentation for EasyOpen.app.')
    .setVersion('-0.0.666alpha')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('', app, document);
}

bootstrap();
