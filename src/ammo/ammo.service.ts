import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAmmoDto } from './dto/create-ammo.dto';
import { UpdateAmmoDto } from './dto/update-ammo.dto';
import { PaginatedResult } from 'src/common/dto/pagination-result';
import { Ammo } from 'generated/prisma/client';

@Injectable()
export class AmmoService {
  constructor(private prisma: PrismaService) {}

  async create(createAmmoDto: CreateAmmoDto) {
    return this.prisma.ammo.create({
      data: createAmmoDto,
    });
  }

  async findAll() {
    return this.prisma.ammo.findMany({
      orderBy: [{ caliber: 'asc' }, { name: 'asc' }],
    });
  }

  async findOne(id: string) {
    const ammo = await this.prisma.ammo.findUnique({
      where: { id },
    });
    if (!ammo) throw new NotFoundException('Патрон не найден');
    return ammo;
  }

  async update(id: string, updateAmmoDto: UpdateAmmoDto) {
    try {
      return await this.prisma.ammo.update({
        where: { id },
        data: updateAmmoDto,
      });
    } catch {
      throw new NotFoundException('Патрон не найден');
    }
  }

  async remove(id: string) {
    try {
      await this.prisma.ammo.delete({ where: { id } });
    } catch {
      throw new NotFoundException('Патрон не найден');
    }
  }

  async getGroupedByCaliber() {
    const ammoList = await this.findAll();
    const grouped = new Map<string, any[]>();

    for (const ammo of ammoList) {
      const caliber = ammo.caliber;
      if (!grouped.has(caliber)) {
        grouped.set(caliber, []);
      }
      grouped.get(caliber)!.push({
        id: ammo.id,
        name: ammo.name,
        damage: ammo.damage,
        penetration: ammo.penetration,
        speed: ammo.initialSpeed ?? '—',
      });
    }

    return Array.from(grouped.entries()).map(([caliber, ammo]) => ({
      id: caliber.replace(/[^a-zA-Z0-9]/g, '_'),
      name: caliber,
      ammo,
    }));
  }

  async findAllPaginated(page: number, limit: number): Promise<PaginatedResult<Ammo>>{
    const skip = (page - 1) * limit;

    const [data, total] = await this.prisma.$transaction([
      this.prisma.ammo.findMany({
        skip,
        take: limit,
        orderBy: [{ caliber: 'asc' }, { name: 'asc' }],
      }),
      this.prisma.ammo.count(),
    ]);

    return { data, total, page, limit };
  }
}