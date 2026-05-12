import { ApiProperty } from '@nestjs/swagger';
import { NewsResponseDto } from './response-news.dto';

export class PaginatedNewsResponseDto {
  @ApiProperty({ type: [NewsResponseDto], description: 'Список новостей на странице' })
  data: NewsResponseDto[];

  @ApiProperty({ example: 24, description: 'Общее количество записей' })
  total: number;

  @ApiProperty({ example: 1, description: 'Текущая страница' })
  page: number;

  @ApiProperty({ example: 10, description: 'Размер страницы' })
  limit: number;
}
