import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateQuestDto } from './dto/create-quest.dto';
import { UpdateQuestDto } from './dto/update-quest.dto';
import { PaginatedResult } from 'src/common/dto/pagination-result';
import { Quest } from 'generated/prisma/client';

@Injectable()
export class QuestsService {
  constructor(private prisma: PrismaService) {}

  async create(createQuestDto: CreateQuestDto) {
    const { mapId, ...rest } = createQuestDto;
    return this.prisma.quest.create({
      data: {
        ...rest,
        ...(mapId && { map: { connect: { id: mapId } } }),
      },
    });
  }

  async findAll() {
    return this.prisma.quest.findMany({
      orderBy: { createdAt: 'desc' },
      include: { map: true },
    });
  }

  async findOne(id: string) {
    const quest = await this.prisma.quest.findUnique({
      where: { id },
      include: { map: true },
    });
    if (!quest) throw new NotFoundException('Квест не найден');
    return quest;
  }

  async update(id: string, updateQuestDto: UpdateQuestDto) {
    try {
      return await this.prisma.quest.update({
        where: { id },
        data: updateQuestDto,
      });
    } catch {
      throw new NotFoundException('Квест не найден');
    }
  }

  async remove(id: string) {
    try {
      await this.prisma.quest.delete({ where: { id } });
    } catch {
      throw new NotFoundException('Квест не найден');
    }
  }

  async findAllPaginated(page: number, limit: number): Promise<PaginatedResult<Quest>> {
    const skip = (page - 1) * limit;

    const [data, total] = await this.prisma.$transaction([
      this.prisma.quest.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: { map: true },
      }),
      this.prisma.quest.count(),
    ]);

    return { data, total, page, limit };
  }
}