import { Controller, Get } from '@nestjs/common';
import { ColumnsService } from '../columns/columns.service';
import { CardsService } from '../cards/cards.service';

@Controller('board')
export class BoardController {
  constructor(
    private readonly columnsService: ColumnsService,
    private readonly cardsService: CardsService,
  ) {}

  @Get()
  async getBoard() {
    const columns = await this.columnsService.findAll();
    
    const columnsWithCards = await Promise.all(
      columns.map(async (col) => {
        const cards = await this.cardsService.findByColumn(col._id.toString());
        return {
          ...col.toObject(),
          cards,
        };
      }),
    );

    return columnsWithCards;
  }
}
