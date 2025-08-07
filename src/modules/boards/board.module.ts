import { Module } from '@nestjs/common';
import { BoardController } from './board.controller';
import { ColumnsModule } from '../columns/columns.module';
import { CardsModule } from '../cards/cards.module';

@Module({
  imports: [ColumnsModule, CardsModule],
  controllers: [BoardController],
})
export class BoardModule {}
