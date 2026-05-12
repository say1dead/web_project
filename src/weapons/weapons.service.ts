import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateWeaponDto } from './dto/create-weapon.dto';
import { UpdateWeaponDto } from './dto/update-weapon.dto';
import { Prisma, Weapon } from 'generated/prisma/client';
import { PaginatedResult } from 'src/common/dto/pagination-result';

type WeaponBuildWithRelations = Prisma.WeaponBuildGetPayload<{
  include: { weapon: true; author: true };
}>;

@Injectable()
export class WeaponsService {
  constructor(private prisma: PrismaService) {}
  
  async create(createWeaponDto: CreateWeaponDto) {
    return this.prisma.weapon.create({ data: createWeaponDto });
  }

  async findAll() {
    return this.prisma.weapon.findMany({ orderBy: { name: 'asc' } });
  }

  async findOne(id: string) {
    const weapon = await this.prisma.weapon.findUnique({ where: { id } });
    if (!weapon) throw new NotFoundException('Оружие не найдено');
    return weapon;
  }

  async update(id: string, updateWeaponDto: UpdateWeaponDto) {
    try {
      return await this.prisma.weapon.update({
        where: { id },
        data: updateWeaponDto,
      });
    } catch {
      throw new NotFoundException('Оружие не найдено');
    }
  }

  async remove(id: string) {
    try {
      await this.prisma.weapon.delete({ where: { id } });
    } catch {
      throw new NotFoundException('Оружие не найдено');
    }
  }

  async findAllPaginated(page: number, limit: number) {
    const skip = (page - 1) * limit;

    const [data, total] = await this.prisma.$transaction([
      this.prisma.weapon.findMany({
        skip,
        take: limit,
        orderBy: { name: 'asc' },
      }),
      this.prisma.weapon.count(),
    ]);

    return { data, total, page, limit };
  }
  
  async findWeaponBuildsByWeaponPaginated(
    weaponId: string,
    page: number,
    limit: number,
  ): Promise<PaginatedResult<WeaponBuildWithRelations>> {
    await this.findOne(weaponId);

    const skip = (page - 1) * limit;
    const where = { weaponId };

    const [data, total] = await this.prisma.$transaction([
      this.prisma.weaponBuild.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: { weapon: true, author: true },
      }),
      this.prisma.weaponBuild.count({ where }),
    ]);

    return { data, total, page, limit };
  }

  async findOneWeaponBuildByWeapon(weaponId: string, buildId: string) {
    await this.findOne(weaponId);

    const build = await this.prisma.weaponBuild.findFirst({
      where: {
        id: buildId,
        weaponId,
      },
      include: { weapon: true, author: true },
    });

    if (!build) {
      throw new NotFoundException('Сборка оружия не найдена');
    }

    return build;
  }
}