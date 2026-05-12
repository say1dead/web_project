import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';
import { News, WeaponBuild } from 'generated/prisma/client';
import { PaginatedResult } from 'src/common/dto/pagination-result';
import { UserResponseDto } from './dto/response-user.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  private readonly userSelect = {
    id: true,
    email: true,
    name: true,
    avatarUrl: true,
    role: true,
    createdAt: true,
    updatedAt: true,
  };

  async create(dto: CreateUserDto) {
    const existingUser = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (existingUser) {
      throw new BadRequestException('Пользователь с таким email уже существует');
    }

    const passwordHash = dto.password
      ? await bcrypt.hash(dto.password, 10)
      : null;

    return this.prisma.user.create({
      data: {
        email: dto.email,
        passwordHash,
        name: dto.name || null,
        avatarUrl: dto.avatarUrl || null,
        role: dto.role || 'user',
      },
      select: this.userSelect,
    });
  }

  async findAll() {
    return this.prisma.user.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      select: this.userSelect,
    });
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: this.userSelect,
    });

    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    return user;
  }

  async update(id: string, dto: UpdateUserDto) {
    await this.findOne(id);

    if (dto.email) {
      const existingUser = await this.prisma.user.findUnique({
        where: { email: dto.email },
      });

      if (existingUser && existingUser.id !== id) {
        throw new BadRequestException(
          'Пользователь с таким email уже существует',
        );
      }
    }

    let passwordHash: string | undefined = undefined;

    if (dto.password && dto.password.trim() !== '') {
      passwordHash = await bcrypt.hash(dto.password, 10);
    }

    return this.prisma.user.update({
      where: { id },
      data: {
        email: dto.email,
        name: dto.name || null,
        avatarUrl: dto.avatarUrl || null,
        role: dto.role || 'user',
        ...(passwordHash ? { passwordHash } : {}),
      },
      select: this.userSelect,
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.user.delete({
      where: { id },
    });
  }

  async findAllPaginated(
    page: number,
    limit: number,
  ): Promise<PaginatedResult<UserResponseDto>> {
    const skip = (page - 1) * limit;

    const [users, total] = await this.prisma.$transaction([
      this.prisma.user.findMany({
        skip,
        take: limit,
        orderBy: { name: 'desc' },
        select: this.userSelect,
      }),
      this.prisma.user.count(),
    ]);

    const data: UserResponseDto[] = users.map((user) => ({
      ...user,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
    }));

    return {
      data,
      total,
      page,
      limit,
    };
  }

  async findNewsByUserPaginated(
    userId: string,
    page: number,
    limit: number,
  ): Promise<PaginatedResult<News>> {
    await this.findOne(userId);

    const skip = (page - 1) * limit;
    const where = { authorId: userId };

    const [data, total] = await this.prisma.$transaction([
      this.prisma.news.findMany({
        where,
        skip,
        take: limit,
        orderBy: { publishedAt: 'desc' },
        include: {
          author: {
            select: this.userSelect,
          },
        },
      }),
      this.prisma.news.count({ where }),
    ]);

    return { data, total, page, limit };
  }

  async findOneNewsByUser(userId: string, newsId: string) {
    await this.findOne(userId);

    const news = await this.prisma.news.findFirst({
      where: {
        id: newsId,
        authorId: userId,
      },
      include: {
        author: {
          select: this.userSelect,
        },
      },
    });

    if (!news) {
      throw new NotFoundException('Новость пользователя не найдена');
    }

    return news;
  }

  async findWeaponBuildsByUserPaginated(
    userId: string,
    page: number,
    limit: number,
  ): Promise<PaginatedResult<WeaponBuild>> {
    await this.findOne(userId);

    const skip = (page - 1) * limit;
    const where = { authorId: userId };

    const [data, total] = await this.prisma.$transaction([
      this.prisma.weaponBuild.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          weapon: true,
          author: {
            select: this.userSelect,
          },
        },
      }),
      this.prisma.weaponBuild.count({ where }),
    ]);

    return { data, total, page, limit };
  }

  async findOneWeaponBuildByUser(userId: string, buildId: string) {
    await this.findOne(userId);

    const build = await this.prisma.weaponBuild.findFirst({
      where: {
        id: buildId,
        authorId: userId,
      },
      include: {
        weapon: true,
        author: {
          select: this.userSelect,
        },
      },
    });

    if (!build) {
      throw new NotFoundException('Сборка пользователя не найдена');
    }

    return build;
  }
}