import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateColumnDto } from './dto/create-column.dto';
import { UpdateColumnDto } from './dto/update-column.dto';
import { Column } from './schemas/column.schema';

@Injectable()
export class ColumnsService {
  // Inject the Mongoose model for the Column schema
  constructor(@InjectModel(Column.name) private columnModel: Model<Column>) {}

  // Retrieve all columns sorted by order ascending
  async findAll() {
    return this.columnModel.find().sort({ order: 1 });
  }

  // Retrieve all columns with their cards sorted by order ascending
  async findAllWithCards() {
    const columns = await this.columnModel.aggregate([
      { $sort: { order: 1 } }, // Sort columns by their order
      {
        $lookup: { // Join with the cards collection
          from: 'cards', // Name of the collection to join with
          localField: '_id', // Column ID
          foreignField: 'columnId', // Field in cards that links to column
          as: 'cards', // Output field name for the joined data
        },
      },
      {
        $addFields: { // Add a sorted version of the cards array
          cards: {
            $sortArray: {
              input: '$cards',
              sortBy: { order: 1 } // Sort cards inside each column
            }
          }
        }
      }
    ]);
  
    // Return columns with sorted cards
    return columns; 
  }
  
  async create(dto: CreateColumnDto) {
    const count = await this.columnModel.countDocuments();
    return this.columnModel.create({ title: dto.title, order: count });
  }

  async updateTitle(id: string, dto: UpdateColumnDto) {
    return this.columnModel.findByIdAndUpdate(id, dto, { new: true });
  }

  async delete(id: string) {
    return this.columnModel.findByIdAndDelete(id);
  }

  // Update the order field of multiple columns based on an array
  async updateOrder(newOrder: { id: string; order: number }[]) {
    const updates = newOrder.map(({ id, order }) =>
      this.columnModel.findByIdAndUpdate(id, { order }),
    );
    await Promise.all(updates);
    return this.findAllWithCards();
  }
}
