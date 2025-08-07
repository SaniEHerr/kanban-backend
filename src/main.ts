import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  // Create a new NestJS application instance using the main application module
  const app = await NestFactory.create(AppModule);

  // Apply global validation pipe to sanitize and validate incoming requests
  // 'whitelist: true' removes any properties that are not in the DTO
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  // Enable Cross-Origin Resource Sharing (CORS) to allow requests from the frontend
  app.enableCors({
    origin: [
      'http://localhost:5173',
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'Accept',
      'Origin',
      'X-Requested-With',
    ],
  });

  // Start the application and listen on port 3000
  await app.listen(3000);
}
// Run function to initialize the application
bootstrap();
