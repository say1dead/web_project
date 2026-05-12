import { ApiProperty } from '@nestjs/swagger';
import { AmmoResponseDto } from './response-ammo.dto';

export class PaginatedAmmoResponseDto {
  @ApiProperty({ type: [AmmoResponseDto], description: 'Список патронов на странице' })
  data: AmmoResponseDto[];

  @ApiProperty({ example: 120, description: 'Общее количество записей' })
  total: number;

  @ApiProperty({ example: 2, description: 'Текущая страница' })
  page: number;

  @ApiProperty({ example: 10, description: 'Размер страницы' })
  limit: number;
}
