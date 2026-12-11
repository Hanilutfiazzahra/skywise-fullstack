import { Body, Controller, HttpCode, Post, UseGuards } from '@nestjs/common';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { AiService } from './ai.service';
import { LessonDraftDto } from './dto/lesson-draft.dto';

@Controller('ai')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('lesson-draft')
  @HttpCode(200)
  @UseGuards(ThrottlerGuard)
  @Throttle({ default: { limit: 10, ttl: 60000 } })
  buatDraf(@Body() dto: LessonDraftDto) {
    return this.aiService.buatDraf(dto.topic);
  }
}
