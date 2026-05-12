import { ApiProperty } from '@nestjs/swagger';
import { WeaponResponseDto } from './response-weapon.dto';

export class PaginatedWeaponsResponseDto {
  @ApiProperty({ type: [WeaponResponseDto], description: 'Список оружия на странице' })
  data: WeaponResponseDto[];

  @ApiProperty({ example: 18, description: 'Общее количество записей' })
  total: number;

  @ApiProperty({ example: 1, description: 'Текущая страница' })
  page: number;

  @ApiProperty({ example: 10, description: 'Размер страницы' })
  limit: number;
}
