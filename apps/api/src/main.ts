/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */
import * as fs from "fs";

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
  Logger.log(`Servers are now running:\n` +
    `*******************\n` +
    `🚀 EasyOpen.app API: http://localhost:${port}/${globalPrefix}\n` +
    `📖 Swagger Docs: http://localhost:${port}\n` +
    `*******************`
  );
}

function initSwagger(app) {
  const config = new DocumentBuilder()
    .setTitle('EasyOpen.app API')
    .setDescription('Early-Development API Documentation for EasyOpen.app.')
    .setVersion('-0.0.666-13alpha')
    .build();

  const swaggerStyle = fs.readFileSync(
    (process.env.NODE_ENV === 'production') ? './assets/swagger.css' : '../assets/swagger.css'
  ).toString();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('', app, document, {
    customSiteTitle: 'EasyOpen.app API',
    customCss: swaggerStyle
  });
}

bootstrap();
