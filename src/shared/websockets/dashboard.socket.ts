import { Injectable, Logger } from '@nestjs/common';
import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  OnGatewayInit,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { DashboardNotifierService } from '../services/dashboard-notifier.service';

@Injectable()
@WebSocketGateway({
  cors: { origin: '*' },
  namespace: '/dashboard',
})
export class DashboardSocket
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer() server!: Server;
  private readonly logger = new Logger(DashboardSocket.name);

  constructor(private notifier: DashboardNotifierService) {}

  afterInit() {
    this.notifier.on('incident:created', (data) =>
      this.broadcast('incident:created', data),
    );
    this.notifier.on('incident:status_updated', (data) =>
      this.broadcast('incident:status_updated', data),
    );
    this.notifier.on('alert:created', (data) =>
      this.broadcast('alert:created', data),
    );
    this.notifier.on('event:registered', (data) =>
      this.broadcast('event:registered', data),
    );
    this.notifier.on('metrics:updated', (data) =>
      this.broadcast('metrics:updated', data),
    );
    this.notifier.on('events:stats:updated', (data) =>
      this.broadcast('events:stats:updated', data),
    );
  }

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('subscribe')
  handleSubscribe(client: Socket, channel: string) {
    client.join(channel);
    client.emit('subscribed', { channel });
  }

  private broadcast(event: string, data: any, excludeSocketId?: string) {
    if (excludeSocketId) {
      this.server?.except(excludeSocketId).emit(event, data);
    } else {
      this.server?.emit(event, data);
    }
  }
}
