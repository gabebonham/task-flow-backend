import { WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';
import { MessageDTO } from '../dtos/message.dto';
import { Injectable } from '@nestjs/common';

@Injectable()
export class SocketService {
  saveMessage(message: MessageDTO) {
    // save message
  }
  async getChat(chatId: string) {
    // get chat
    return { id: chatId, workerId: 'w123' };
  }
}
