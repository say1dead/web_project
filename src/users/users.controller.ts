import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Redirect,
  Render,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @Render('users/index')
  async index() {
    const users = await this.usersService.findAll();

    return {
      title: 'Пользователи',
      users,
    };
  }

  @Get('add')
  @Render('users/add')
  addPage() {
    return {
      title: 'Добавить пользователя',
    };
  }

  @Post()
  @Redirect('/users')
  async create(@Body() dto: CreateUserDto) {
    await this.usersService.create(dto);
    return {};
  }

  @Get('edit/:id')
  @Render('users/edit')
  async editPage(@Param('id') id: string) {
    const user = await this.usersService.findOne(id);

    return {
      title: 'Редактировать пользователя',
      user,
    };
  }

  @Post('edit/:id')
  @Redirect('/users')
  async update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    await this.usersService.update(id, dto);
    return {};
  }

  @Post('delete/:id')
  @Redirect('/users')
  async remove(@Param('id') id: string) {
    await this.usersService.remove(id);
    return {};
  }
}