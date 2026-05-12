import { ApiProperty } from '@nestjs/swagger';
import { WeaponBuildResponseDto } from './response-weapon-build.dto';

export class PaginatedWeaponBuildsResponseDto {
  @ApiProperty({ type: [WeaponBuildResponseDto], description: 'Список сборок на странице' })
  data: WeaponBuildResponseDto[];

  @ApiProperty({ example: 12, description: 'Общее количество записей' })
  total: number;

  @ApiProperty({ example: 1, description: 'Текущая страница' })
  page: number;

  @ApiProperty({ example: 10, description: 'Размер страницы' })
  limit: number;
}
