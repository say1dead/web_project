import { Module } from '@nestjs/common';
import { NewsService } from './news.service';
import { NewsController } from './news.controller';
import { NewsApiController } from './news-api.controller';

@Module({
  controllers: [NewsController, NewsApiController],
  providers: [NewsService],
  exports: [NewsService],
})
export class NewsModule {}
