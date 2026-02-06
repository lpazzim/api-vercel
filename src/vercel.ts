import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ExpressAdapter } from '@nestjs/platform-express';
import express from 'express';

let cached: any;

async function createServer() {
  const server = express();
  const adapter = new ExpressAdapter(server);

  const app = await NestFactory.create(AppModule, adapter);
  app.enableCors({ origin: '*' });

  await app.init();
  return server;
}

export default async function handler(req: any, res: any) {
  if (!cached) cached = await createServer();
  return cached(req, res);
}
