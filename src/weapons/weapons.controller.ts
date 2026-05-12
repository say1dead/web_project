import { Controller, Get, Post, Body, Patch, Param, Delete, Render, Redirect } from '@nestjs/common';
import { WeaponsService } from './weapons.service';
import { CreateWeaponDto } from './dto/create-weapon.dto';
import { UpdateWeaponDto } from './dto/update-weapon.dto';
import { ApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()
@Controller('weapons')
export class WeaponsController {
  constructor(private readonly weaponsService: WeaponsService) {}

  @Get('admin')
  @Render('weapons/index')
  async adminList() {
    const weapons = await this.weaponsService.findAll();
    return { title: 'Управление оружием', weapons };
  }

  @Get('add')
  @Render('weapons/add')
  addForm() {
    return { title: 'Добавить оружие' };
  }

  @Post()
  @Redirect('/weapons/admin')
  async create(@Body() createWeaponDto: CreateWeaponDto) {
    await this.weaponsService.create(createWeaponDto);
  }

  @Get(':id/edit')
  @Render('weapons/edit')
  async editForm(@Param('id') id: string) {
    const weapon = await this.weaponsService.findOne(id);
    return { title: 'Редактировать оружие', weapon };
  }

  @Patch(':id')
  @Redirect('/weapons/admin')
  async update(@Param('id') id: string, @Body() updateWeaponDto: UpdateWeaponDto) {
    await this.weaponsService.update(id, updateWeaponDto);
  }

  @Delete(':id')
  @Redirect('/weapons/admin')
  async remove(@Param('id') id: string) {
    await this.weaponsService.remove(id);
  }
}