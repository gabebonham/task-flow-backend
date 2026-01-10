import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { MessageDTO } from '../dtos/message.dto';
import { Socket, Server } from 'socket.io';
import { Inject, Injectable, UseFilters } from '@nestjs/common';
import { WsExceptionFilter } from '../errors/ws-exception-filter';
import { SocketService } from '../services/socket.service';

@WebSocketGateway({ namespace: 'chat' })
@UseFilters(new WsExceptionFilter())
export class SocketGateway implements OnGatewayConnection, OnGatewayDisconnect {
  handleConnection(client: Socket) {}
  handleDisconnect(client: any) {}
  @WebSocketServer()
  server: Server;
  constructor(@Inject() private readonly socketService: SocketService) {}
  @SubscribeMessage('send-message')
  async handleSendMessage(@MessageBody() message: MessageDTO) {
    this.socketService.saveMessage(message);
    this.server
      .to(message.chatId)
      .emit('receive-message', { ...message, bunda: 'doida' });
  }
  @SubscribeMessage('join-chat')
  async handleJoinChat(
    @ConnectedSocket() client: Socket,
    @MessageBody('chatId') chatId: string,
  ) {
    const chat = await this.socketService.getChat(chatId);
    client.join(chat.id);
    return chat;
  }
}
