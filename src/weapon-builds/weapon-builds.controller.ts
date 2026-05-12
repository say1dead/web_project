import { Controller, Get, Post, Body, Patch, Param, Delete, Render, Redirect } from '@nestjs/common';
import { WeaponBuildsService } from './weapon-builds.service';
import { CreateWeaponBuildDto } from './dto/create-weapon-build.dto';
import { UpdateWeaponBuildDto } from './dto/update-weapon-build.dto';
import { PrismaService } from '../prisma/prisma.service';
import { ApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()
@Controller('weapon-builds')
export class WeaponBuildsController {
  constructor(
    private readonly buildsService: WeaponBuildsService,
    private readonly prisma: PrismaService,
  ) {}

  @Get()
  @Render('weapon-builds')
  async publicList() {
    const builds = await this.buildsService.findAll();

    const items = builds.map((build) => ({
      id: build.id,
      title: build.name,
      image: build.weapon?.imageUrl || '/images/weapon-builds/default.jpg',
      description: build.description,
    }));

    return { title: 'Сборки оружия', items, type: 'weapon-builds' };
  }

  @Get('admin')
  @Render('weapon-builds/index')
  async adminList() {
    const builds = await this.buildsService.findAll();
    return { title: 'Управление сборками', builds };
  }

  @Get('add')
  @Render('weapon-builds/add')
  async addForm() {
    const weapons = await this.prisma.weapon.findMany();
    const users = await this.prisma.user.findMany();
    return { title: 'Добавить сборку', weapons, users };
  }

  @Post()
  @Redirect('/weapon-builds/admin')
  async create(@Body() createDto: CreateWeaponBuildDto) {
    await this.buildsService.create(createDto);
  }

  @Get(':id/edit')
  @Render('weapon-builds/edit')
  async editForm(@Param('id') id: string) {
    const build = await this.buildsService.findOne(id);
    const weapons = await this.prisma.weapon.findMany();
    const users = await this.prisma.user.findMany();
    return { title: 'Редактировать сборку', build, weapons, users };
  }

  @Patch(':id')
  @Redirect('/weapon-builds/admin')
  async update(@Param('id') id: string, @Body() updateDto: UpdateWeaponBuildDto) {
    await this.buildsService.update(id, updateDto);
  }

  @Delete(':id')
  @Redirect('/weapon-builds/admin')
  async remove(@Param('id') id: string) {
    await this.buildsService.remove(id);
  }
}