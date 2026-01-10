import { Module } from '@nestjs/common';
import { SocketService } from './services/socket.service';
import { SocketGateway } from './gateways/socket.gateway';

@Module({
  imports: [],
  controllers: [],
  providers: [SocketService, SocketGateway],
  exports: [SocketModule],
})
export class SocketModule {}
