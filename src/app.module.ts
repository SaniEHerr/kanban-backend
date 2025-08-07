import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ColumnsModule } from './modules/columns/columns.module';
import { CardsModule } from './modules/cards/cards.module';
import { BoardModule } from './modules/boards/board.module';

@Module({
  // Import external modules and feature modules
  imports: [
    MongooseModule.forRoot('mongodb+srv://santiagoeherrera:5WvBEUEUYYeEN1Pp@cluster0.zelon.mongodb.net/'),

    // Feature modules for handling different domains
    ColumnsModule,
    CardsModule,
    BoardModule,
  ],

  // Define controllers that handle incoming HTTP requests
  controllers: [AppController],

  // Define providers (services, injectables) used throughout the app
  providers: [AppService],
})
export class AppModule {}
