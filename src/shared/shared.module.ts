import { Global, Module } from '@nestjs/common';
import { DashboardSocket } from './websockets/dashboard.socket';
import { DashboardNotifierService } from './services/dashboard-notifier.service';

@Global()
@Module({
  providers: [DashboardNotifierService, DashboardSocket],
  exports: [DashboardNotifierService, DashboardSocket],
})
export class SharedModule {}
