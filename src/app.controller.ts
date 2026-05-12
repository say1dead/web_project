import { Controller, Get, Render, Query } from '@nestjs/common';
import { AppService } from './app.service';
import { MapsService } from './maps/maps.service';
import { NewsService } from './news/news.service';
import { WeaponBuildsService } from './weapon-builds/weapon-builds.service';
import { ApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()
@Controller()
export class AppController {
  constructor(private readonly appService: AppService, private readonly mapsService: MapsService, private readonly newsService: NewsService,private readonly weaponBuildsService: WeaponBuildsService,) {}

  @Get()
  @Render('index')
  async getIndexPage(@Query('auth') auth: string) {
    const user = auth === 'true' ? { name: 'Kochurov Sergey', loggedIn: true } : null;
    const mapsFromDb = await this.mapsService.findAll();

    const maps = mapsFromDb.map(map => ({
      name: map.name,
      image: map.imageUrl,
    }));

    const newsFromDb = await this.newsService.findAll();
    const news = newsFromDb.map(item => ({
      title: item.title,
      content: item.content,
      imageUrl: item.imageUrl,
      publishedAt: item.publishedAt,
    }));

    return {
      title: 'Справочник по таркову',
      mapsTitle: 'Карты',
      maps: maps,
      newsTitle: 'Новости',
      news: news,
      user,
      isAuthenticated: !!user,
    };
  }

  @Get('/feedback')
  @Render('feedback')
  getFeedbackPage() {
    return {
      title: 'Обратная связь',
    };
  }

  @Get('/markdown')
  @Render('markdown')
  getMarkdownPage() {
    return {
      title: 'Обратная связь',
    };
  }
}
