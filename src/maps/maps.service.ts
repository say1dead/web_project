import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMapDto } from './dto/create-map.dto';
import { UpdateMapDto } from './dto/update-map.dto';
import { Subject, Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { PaginatedResult } from 'src/common/dto/pagination-result';
import { Quest, Map } from 'generated/prisma/client';

@Injectable()
export class MapsService {

  constructor(private prisma: PrismaService) {}

  private newsStream = new Subject<any>();

  getNewsStream() {
    return this.newsStream.asObservable();
  }

  private emitEvent(type: string, data: any) {
    const payload = { type, data, timestamp: new Date().toISOString() };
    this.newsStream.next(payload);
    console.log(`SSE event emitted: ${type}`, data);
  }

  async create(createMapDto: CreateMapDto) {
    const map = await this.prisma.map.create({ data: createMapDto });
    this.emitEvent('created', map);
    return map;
  }

  async findAll() {
    return this.prisma.map.findMany({ orderBy: { name: 'asc' } });
  }

  async findOne(id: string) {
    const map = await this.prisma.map.findUnique({ where: { id } });
    if (!map) throw new NotFoundException('Карта не найдена');
    return map;
  }

  async update(id: string, updateMapDto: UpdateMapDto) {
    try {
      const map = await this.prisma.map.update({ where: { id }, data: updateMapDto });
      this.emitEvent('updated', map);
      return map;
    } catch {
      throw new NotFoundException('Карта не найдена');
    }
  }

  async remove(id: string) {
    try {
      await this.prisma.map.delete({ where: { id } });
      this.emitEvent('deleted', { id });
    } catch {
      throw new NotFoundException('Карта не найдена');
    }
  }

  async findAllPaginated(page: number, limit: number): Promise<PaginatedResult<Map>> {
    const skip = (page - 1) * limit;

    const [data, total] = await this.prisma.$transaction([
      this.prisma.map.findMany({
        skip,
        take: limit,
        orderBy: { name: 'asc' },
      }),
      this.prisma.map.count(),
    ]);

    return { data, total, page, limit };
  }

  async findQuestsByMapPaginated(mapId: string, page: number, limit: number): Promise<PaginatedResult<Quest>> {
    await this.findOne(mapId);

    const skip = (page - 1) * limit;
    const where = { mapId };

    const [data, total] = await this.prisma.$transaction([
      this.prisma.quest.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: { map: true },
      }),
      this.prisma.quest.count({ where }),
    ]);

    return { data, total, page, limit };
  }

  async findOneQuestByMap(mapId: string, questId: string) {
    await this.findOne(mapId);

    const quest = await this.prisma.quest.findFirst({
      where: {
        id: questId,
        mapId,
      },
      include: { map: true },
    });

    if (!quest) {
      throw new NotFoundException('Квест карты не найден');
    }

    return quest;
  }
}