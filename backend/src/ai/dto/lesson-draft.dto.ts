import { Transform } from 'class-transformer';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class LessonDraftDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Topik harus berupa teks.' })
  @MinLength(3, { message: 'Topik minimal 3 karakter.' })
  @MaxLength(200, { message: 'Topik maksimal 200 karakter.' })
  topic: string;
}
