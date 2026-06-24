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
import { DashboardNotifierService } from '../../../shared/services/dashboard-notifier.service';

@Injectable()
@WebSocketGateway({
  cors: { origin: '*' },
  namespace: '/dashboard',
})
export class DashboardGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer() server!: Server;
  private readonly logger = new Logger(DashboardGateway.name);

  constructor(private notifier: DashboardNotifierService) {}

  afterInit() {
    this.notifier.on('incident:created', (d, ex) => this.broadcast('incident:created', d, ex));
    this.notifier.on('incident:status_updated', (d, ex) => this.broadcast('incident:status_updated', d, ex));
    this.notifier.on('alert:created', (d, ex) => this.broadcast('alert:created', d, ex));
    this.notifier.on('event:critical', (d, ex) => this.broadcast('event:critical', d, ex));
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
