import { Controller, Get, Post, Body, Patch, Param, Delete, Render, Redirect } from '@nestjs/common';
import { NewsService } from './news.service';
import { CreateNewsDto } from './dto/create-news.dto';
import { UpdateNewsDto } from './dto/update-news.dto';
import { ApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()
@Controller('news')
export class NewsController {
  constructor(private readonly newsService: NewsService) {}

  @Get()
  @Render('news/index')
  async findAll() {
    const news = await this.newsService.findAll();
    return { title: 'Управление новостями', news };
  }

  @Get('add')
  @Render('news/add')
  addForm() {
    return { title: 'Добавить новость' };
  }

  @Post()
  @Redirect('/news')
  async create(@Body() createNewsDto: CreateNewsDto) {
    await this.newsService.create(createNewsDto);
  }

  @Get(':id')
  @Render('news/show')
  async findOne(@Param('id') id: string) {
    const news = await this.newsService.findOne(id);
    return { title: news.title, news };
  }

  @Get(':id/edit')
  @Render('news/edit')
  async editForm(@Param('id') id: string) {
    const news = await this.newsService.findOne(id);
    return { title: 'Редактировать новость', news };
  }

  @Patch(':id')
  @Redirect('/news')
  async update(@Param('id') id: string, @Body() updateNewsDto: UpdateNewsDto) {
    await this.newsService.update(id, updateNewsDto);
  }

  @Delete(':id')
  @Redirect('/news')
  async remove(@Param('id') id: string) {
    await this.newsService.remove(id);
  }
}