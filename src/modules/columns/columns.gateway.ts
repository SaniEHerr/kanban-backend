import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
} from '@nestjs/websockets';
import { Server } from 'socket.io';
import { ColumnsService } from './columns.service';

@WebSocketGateway({ cors: true })
export class ColumnsGateway {
  @WebSocketServer()
  server: Server;

  constructor(private readonly columnsService: ColumnsService) {}

  @SubscribeMessage('createColumn')
  async handleCreateColumn(@MessageBody() data: { title: string }) {
    const column = await this.columnsService.create({ title: data.title });
    this.server.emit('columnCreated', column);
    return column;
  }

  @SubscribeMessage('updateColumnTitle')
  async handleUpdateColumnTitle(@MessageBody() data: { id: string; title: string }) {
    const updated = await this.columnsService.updateTitle(data.id, { title: data.title });
    this.server.emit('columnUpdated', updated);
    return updated;
  }

  @SubscribeMessage('deleteColumn')
  async handleDeleteColumn(@MessageBody() data: { id: string }) {
    const deleted = await this.columnsService.delete(data.id);
    this.server.emit('columnDeleted', deleted);
    return deleted;
  }

  @SubscribeMessage('reorderColumns')
  async handleReorderColumns(
    @MessageBody() data: { id: string; order: number }[],
  ) {
    await this.columnsService.updateOrder(data);
  
    const fullColumns = await this.columnsService.findAllWithCards();  
    this.server.emit('columnsReordered', fullColumns);
    return fullColumns;
  }
}
