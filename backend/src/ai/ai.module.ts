import { Module } from '@nestjs/common';
import { ThrottlerModule } from '@nestjs/throttler';
import { AiController } from './ai.controller.js';
import { AiService } from './ai.service.js';

@Module({
  imports: [ThrottlerModule.forRoot([{ ttl: 60000, limit: 20 }])],
  controllers: [AiController],
  providers: [AiService],
})
export class AiModule {}
