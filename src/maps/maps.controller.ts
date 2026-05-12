import { Controller, Get, Post, Body, Patch, Param, Delete, Render, Redirect, Sse } from '@nestjs/common';
import { MapsService } from './maps.service';
import { CreateMapDto } from './dto/create-map.dto';
import { UpdateMapDto } from './dto/update-map.dto';
import { map, Observable } from 'rxjs';
import { ApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()
@Controller('maps')
export class MapsController {
  constructor(private readonly mapsService: MapsService) {}

  @Sse('stream')
  stream() {
    return this.mapsService.getNewsStream().pipe(
      map((data) => ({
        id: Date.now().toString(),
        data: JSON.stringify(data),
      })),
    );
  }

  @Get()
  @Render('maps')
  async findAll() {
    const maps = await this.mapsService.findAll();
    return { title: 'Карты', maps };
  }

  @Get('add')
  @Render('maps/add')
  addForm() {
    return { title: 'Добавить карту' };
  }

  @Post()
  @Redirect('/maps')
  async create(@Body() createMapDto: CreateMapDto) {
    await this.mapsService.create(createMapDto);
  }

  @Get(':id')
  @Render('maps/show')
  async findOne(@Param('id') id: string) {
    const map = await this.mapsService.findOne(id);
    return { title: map.name, map };
  }

  @Get(':id/edit')
  @Render('maps/edit')
  async editForm(@Param('id') id: string) {
    const map = await this.mapsService.findOne(id);
    return { title: 'Редактировать карту', map };
  }

  @Patch(':id')
  @Redirect('/maps')
  async update(@Param('id') id: string, @Body() updateMapDto: UpdateMapDto) {
    await this.mapsService.update(id, updateMapDto);
  }

  @Delete(':id')
  @Redirect('/maps')
  async remove(@Param('id') id: string) {
    await this.mapsService.remove(id);
  }
}