import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateNewsDto } from './dto/create-news.dto';
import { UpdateNewsDto } from './dto/update-news.dto';
import { News } from 'generated/prisma/client';
import { PaginatedResult } from 'src/common/dto/pagination-result';

@Injectable()
export class NewsService {
  constructor(private prisma: PrismaService) {}

  async create(createNewsDto: CreateNewsDto) {
    let authorId = createNewsDto.authorId;
    if (!authorId) {
      const existingUser = await this.prisma.user.findFirst();
      if (existingUser) {
        authorId = existingUser.id;
      } else {
        const systemUser = await this.prisma.user.create({
          data: {
            email: 'system@example.com',
            name: 'System',
            role: 'admin',
          },
        });
        authorId = systemUser.id;
      }
    }
    return this.prisma.news.create({
      data: {
        ...createNewsDto,
        authorId,
      },
    });
  }

  async findAll() {
    return this.prisma.news.findMany({
      orderBy: { publishedAt: 'desc' },
      include: { author: true },
    });
  }

  async findOne(id: string) {
    const news = await this.prisma.news.findUnique({
      where: { id },
      include: { author: true },
    });
    if (!news) throw new NotFoundException('Новость не найдена');
    return news;
  }

  async update(id: string, updateNewsDto: UpdateNewsDto) {
    try {
      const data = {
        ...updateNewsDto,
        publishedAt: updateNewsDto.publishedAt ? new Date(updateNewsDto.publishedAt) : undefined,
      };
      return await this.prisma.news.update({
        where: { id },
        data,
      });
    } catch {
      throw new NotFoundException('Новость не найдена');
    }
  }

  async remove(id: string) {
    try {
      await this.prisma.news.delete({ where: { id } });
    } catch {
      throw new NotFoundException('Новость не найдена');
    }
  }

  async findAllPaginated(page: number, limit: number): Promise<PaginatedResult<News>> {
    const skip = (page - 1) * limit;

    const [data, total] = await this.prisma.$transaction([
      this.prisma.news.findMany({
        skip,
        take: limit,
        orderBy: { publishedAt: 'desc' },
        include: { author: true },
      }),
      this.prisma.news.count(),
    ]);

    return { data, total, page, limit };
  }
}