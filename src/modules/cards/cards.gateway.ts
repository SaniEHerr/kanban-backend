import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
} from '@nestjs/websockets';
import { Server } from 'socket.io';
import { CardsService } from './cards.service';

@WebSocketGateway({ cors: true })
export class CardsGateway {
  @WebSocketServer()
  server: Server;

  constructor(private readonly cardsService: CardsService) {}

  @SubscribeMessage('createCard')
  async handleCreateCard(@MessageBody() data: { title: string; columnId: string }) {
    const card = await this.cardsService.create(data);
    this.server.emit('cardCreated', card);
    return card;
  }

  @SubscribeMessage('updateCard')
  async handleUpdateCard(@MessageBody() data: { cardId: string; title?: string; description?: string }) {
    const updated = await this.cardsService.update(data.cardId, {
      title: data.title,
      description: data.description,
    });
    this.server.emit('cardUpdated', updated);
    return updated;
  }

  @SubscribeMessage('deleteCard')
  async handleDeleteCard(@MessageBody() data: { cardId: string }) {
    const deleted = await this.cardsService.delete(data.cardId);
    this.server.emit('cardDeleted', deleted);
    return deleted;
  }

  @SubscribeMessage('reorderCardsInColumn')
  async handleReorderCards(@MessageBody() data: { columnId: string; cards: { id: string; order: number }[] }) {
    const updated = await this.cardsService.reorderInColumn(data.columnId, data.cards);
    this.server.emit('cardsReorderedInColumn', { columnId: data.columnId, cards: updated });
    return updated;
  }

  @SubscribeMessage('moveCard')
  async handleMoveCard(
    @MessageBody()
    data: { cardId: string; sourceColumnId: string; targetColumnId: string; targetIndex: number },
  ) {
    const { sourceCards, targetCards } = await this.cardsService.moveCard(
      data.cardId,
      data.sourceColumnId,
      data.targetColumnId,
      data.targetIndex,
    );
    this.server.emit('cardMoved', {
      cardId: data.cardId,
      sourceColumnId: data.sourceColumnId,
      targetColumnId: data.targetColumnId,
      sourceCards,
      targetCards,
    });
    return { sourceCards, targetCards };
  }
}
