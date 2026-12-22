import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateLessonDto } from './dto/create-lesson.dto.js';
import { UpdateLessonDto } from './dto/update-lesson.dto.js';

@Injectable()
export class LessonsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createLessonDto: CreateLessonDto) {
    await this.pastikanJudulBelumAda(createLessonDto.title);

    return this.prisma.lesson.create({
      data: {
        title: createLessonDto.title.trim(),
        theme: createLessonDto.theme,
        description: createLessonDto.description.trim(),
        icon: createLessonDto.icon ?? '📘',
        content: createLessonDto.content ?? '',
        funFact: createLessonDto.funFact ?? '',
        level: createLessonDto.level ?? 1,
        published: createLessonDto.published ?? true,
        publishedAt: createLessonDto.publishedAt
          ? new Date(createLessonDto.publishedAt)
          : new Date(),
      },
    });
  }

  findAll(theme?: string) {
    return this.prisma.lesson.findMany({
      where: theme ? { theme } : undefined,
      orderBy: { createdAt: 'asc' },
    });
  }

  async findOne(id: string) {
    const lesson = await this.prisma.lesson.findUnique({ where: { id } });
    if (!lesson) {
      throw new NotFoundException(`Materi dengan id "${id}" tidak ditemukan.`);
    }
    return lesson;
  }

  async update(id: string, updateLessonDto: UpdateLessonDto) {
    await this.findOne(id);

    const { title, description, publishedAt, ...lainnya } = updateLessonDto;
    if (title) {
      await this.pastikanJudulBelumAda(title, id);
    }

    return this.prisma.lesson.update({
      where: { id },
      data: {
        ...lainnya,
        ...(title !== undefined ? { title: title.trim() } : {}),
        ...(description !== undefined ? { description: description.trim() } : {}),
        ...(publishedAt !== undefined
          ? { publishedAt: new Date(publishedAt) }
          : {}),
      },
    });
  }

  async remove(id: string) {
    const lesson = await this.findOne(id);
    await this.prisma.lesson.delete({ where: { id } });
    return { message: `Materi "${lesson.title}" berhasil dihapus.` };
  }

  async stats() {
    const total = await this.prisma.lesson.count();
    const perTema = await this.prisma.lesson.groupBy({
      by: ['theme'],
      _count: { _all: true },
    });

    return {
      total,
      perTema: perTema.map((item) => ({
        theme: item.theme,
        jumlah: item._count._all,
      })),
    };
  }

  private async pastikanJudulBelumAda(title: string, kecualiId?: string) {
    const kembar = await this.prisma.lesson.findFirst({
      where: {
        title: { equals: title.trim(), mode: 'insensitive' },
        ...(kecualiId ? { id: { not: kecualiId } } : {}),
      },
    });
    if (kembar) {
      throw new ConflictException(`Materi dengan judul "${title}" sudah ada.`);
    }
  }
}
