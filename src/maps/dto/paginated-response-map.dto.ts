import { ApiProperty } from '@nestjs/swagger';
import { MapResponseDto } from './response-map.dto';

export class PaginatedMapsResponseDto {
  @ApiProperty({ type: [MapResponseDto], description: 'Список карт на странице' })
  data: MapResponseDto[];

  @ApiProperty({ example: 7, description: 'Общее количество записей' })
  total: number;

  @ApiProperty({ example: 1, description: 'Текущая страница' })
  page: number;

  @ApiProperty({ example: 10, description: 'Размер страницы' })
  limit: number;
}
