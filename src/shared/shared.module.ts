import { Global, Module } from '@nestjs/common';
import { DashboardNotifierService } from './services/dashboard-notifier.service';

@Global()
@Module({
  providers: [DashboardNotifierService],
  exports: [DashboardNotifierService],
})
export class SharedModule {}
