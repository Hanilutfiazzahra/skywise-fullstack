import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AiModule } from './ai/ai.module.js';
import { AuthModule } from './auth/auth.module.js';
import { LessonsModule } from './lessons/lessons.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), AuthModule, LessonsModule, AiModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
