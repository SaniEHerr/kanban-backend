import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Card } from './schemas/card.schema';
import { CreateCardDto } from './dto/create-card.dto';
import { UpdateCardDto } from './dto/update-card.dto';

@Injectable()
export class CardsService {
  constructor(@InjectModel(Card.name) private cardModel: Model<Card>) {}

  async findAll() {
    return this.cardModel.find().sort({ order: 1 });
  }

  async findByColumn(columnId: string) {
    return this.cardModel.find({ columnId: new Types.ObjectId(columnId) }).sort({ order: 1 });
  }

  async findById(id: string) {
    return this.cardModel.findById(id);
  }

  async create(dto: CreateCardDto) {
    const count = await this.cardModel.countDocuments({ columnId: new Types.ObjectId(dto.columnId) });
    return this.cardModel.create({ 
      title: dto.title,
      columnId: new Types.ObjectId(dto.columnId), 
      order: count 
    });
  }

  async update(id: string, dto: UpdateCardDto) {
    const updateData: any = { ...dto };
    if (dto.columnId) {
      updateData.columnId = new Types.ObjectId(dto.columnId);
    }
    return this.cardModel.findByIdAndUpdate(id, updateData, { new: true });
  }

  async delete(id: string) {
    return this.cardModel.findByIdAndDelete(id);
  }

  async reorderInColumn(columnId: string, cards: { id: string; order: number }[]) {
    const updates = cards.map((c) =>
      this.cardModel.findByIdAndUpdate(c.id, { order: c.order }),
    );
    await Promise.all(updates);
    return this.findByColumn(columnId);
  }

  // Move a card from one column to another (or within the same column)
  // and update the order of cards in both source and target columns
  async moveCard(
    cardId: string,
    sourceColumnId: string,
    targetColumnId: string,
    targetIndex: number,
  ) {
    // Find the card to be moved by its ID
    const card = await this.cardModel.findById(cardId);
    if (!card) return null;

    // Update the card's column to the target column
    card.columnId = new Types.ObjectId(targetColumnId) as any;
    await card.save();

    // Get all cards in the source column, excluding the moved card
    const sourceCards = await this.cardModel.find({ columnId: new Types.ObjectId(sourceColumnId), _id: { $ne: cardId } }).sort({ order: 1 }); // Sort by current order

    // Reassign the order of the remaining cards in the source column
    sourceCards.forEach((c, idx) => (c.order = idx));
    await Promise.all(sourceCards.map((c) => c.save())); // Save all updated cards

    // Get all cards in the target column, excluding the moved card
    const targetCards = await this.cardModel.find({ columnId: new Types.ObjectId(targetColumnId), _id: { $ne: cardId } }).sort({ order: 1 }); // Sort by current order

    // Insert the moved card into the correct position within the target column
    targetCards.splice(targetIndex, 0, card);

    // Reassign the order of all cards in the target column
    targetCards.forEach((c, idx) => (c.order = idx));
    await Promise.all(targetCards.map((c) => c.save())); // Save all updated cards

    // Return the updated cards from both source and target columns
    return { sourceCards, targetCards };
  }
}
