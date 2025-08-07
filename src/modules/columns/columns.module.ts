import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ColumnsController } from './columns.controller';
import { ColumnsService } from './columns.service';
import { ColumnsGateway } from './columns.gateway';
import { Column, ColumnSchema } from './schemas/column.schema';

@Module({
  // Register the Column schema with Mongoose so it can be injected into services
  imports: [MongooseModule.forFeature([{ name: Column.name, schema: ColumnSchema }])],
  controllers: [ColumnsController],
  providers: [ColumnsService, ColumnsGateway],

  // Export the ColumnsService so it can be used in other modules
  exports: [ColumnsService],
})
export class ColumnsModule {}
