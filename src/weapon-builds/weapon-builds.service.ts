import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateWeaponBuildDto } from './dto/create-weapon-build.dto';
import { UpdateWeaponBuildDto } from './dto/update-weapon-build.dto';
import { WeaponBuild } from 'generated/prisma/client';
import { PaginatedResult } from 'src/common/dto/pagination-result';

@Injectable()
export class WeaponBuildsService {
  constructor(private prisma: PrismaService) {}

  async create(createDto: CreateWeaponBuildDto) {
    return this.prisma.weaponBuild.create({ data: createDto });
  }

  async findAll() {
    return this.prisma.weaponBuild.findMany({
      orderBy: { createdAt: 'desc' },
      include: { weapon: true, author: true },
    });
  }

  async findOne(id: string) {
    const build = await this.prisma.weaponBuild.findUnique({
      where: { id },
      include: { weapon: true, author: true },
    });
    if (!build) throw new NotFoundException('Сборка не найдена');
    return build;
  }

  async update(id: string, updateDto: UpdateWeaponBuildDto) {
    try {
      return await this.prisma.weaponBuild.update({
        where: { id },
        data: updateDto,
      });
    } catch {
      throw new NotFoundException('Сборка не найдена');
    }
  }

  async remove(id: string) {
    try {
      await this.prisma.weaponBuild.delete({ where: { id } });
    } catch {
      throw new NotFoundException('Сборка не найдена');
    }
  }

  async findAllPaginated(page: number, limit: number): Promise<PaginatedResult<WeaponBuild>> {
    const skip = (page - 1) * limit;

    const [data, total] = await this.prisma.$transaction([
      this.prisma.weaponBuild.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: { weapon: true, author: true },
      }),
      this.prisma.weaponBuild.count(),
    ]);

    return { data, total, page, limit };
  }
}