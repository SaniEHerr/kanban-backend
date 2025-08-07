import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { ColumnsService } from './columns.service';
import { CreateColumnDto } from './dto/create-column.dto';
import { UpdateColumnDto } from './dto/update-column.dto';

@Controller('columns') // Define the base route for this controller: /columns
export class ColumnsController {
  // Inject the ColumnsService to access business logic
  constructor(private readonly columnsService: ColumnsService) {}

  @Get()
  findAll() {
    return this.columnsService.findAll();
  }

  @Post()
  create(@Body() dto: CreateColumnDto) {
    return this.columnsService.create(dto);
  }

  @Patch(':id')
  updateTitle(@Param('id') id: string, @Body() dto: UpdateColumnDto) {
    return this.columnsService.updateTitle(id, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.columnsService.delete(id);
  }

  @Patch('reorder')
  reorder(@Body() newOrder: { id: string; order: number }[]) {
    return this.columnsService.updateOrder(newOrder);
  }
}
