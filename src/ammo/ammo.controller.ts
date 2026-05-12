import { Controller, Get, Post, Body, Patch, Param, Delete, Render, Redirect, Res } from '@nestjs/common';
import { Response } from 'express';
import { AmmoService } from './ammo.service';
import { CreateAmmoDto } from './dto/create-ammo.dto';
import { UpdateAmmoDto } from './dto/update-ammo.dto';
import { ApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()
@Controller('ammo')
export class AmmoController {
  constructor(private readonly ammoService: AmmoService) {}

  @Get()
  @Render('ammo/index')
  async findAll() {
    const calibers = await this.ammoService.getGroupedByCaliber();
    return { title: 'Патроны', calibers };
  }

  @Get('add')
  @Render('ammo/add')
  addForm() {
    return { title: 'Добавить патрон' };
  }

  @Post()
  @Render('ammo/index')
  async create(@Body() createAmmoDto: CreateAmmoDto) {
    await this.ammoService.create(createAmmoDto);
  }

  @Get(':id/edit')
  @Render('ammo/edit')
  async editForm(@Param('id') id: string) {
    const ammo = await this.ammoService.findOne(id);
    return { title: 'Редактировать патрон', ammo };
  }

  @Patch(':id')
  @Render('ammo/index')
  async update(@Param('id') id: string, @Body() updateAmmoDto: UpdateAmmoDto) {
    await this.ammoService.update(id, updateAmmoDto);
  }

  @Delete(':id')
  @Render('ammo/index')
  async remove(@Param('id') id: string) {
    await this.ammoService.remove(id);
  }
}