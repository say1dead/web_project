import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class WeaponBuildResponseDto {
  @ApiProperty({ example: '6a9868c3-2e6a-4b54-9f5d-392d89c0633b', description: 'UUID сборки' })
  id: string;

  @ApiProperty({ example: 'Budget AK build', description: 'Название сборки' })
  name: string;

  @ApiPropertyOptional({ example: 'Сборка для раннего вайпа', description: 'Описание сборки' })
  description?: string;

  @ApiPropertyOptional({ example: 52, description: 'Эргономика' })
  ergonomics?: number;

  @ApiPropertyOptional({ example: 74, description: 'Отдача' })
  recoil?: number;

  @ApiPropertyOptional({ example: 100, description: 'Дальность пристрелки' })
  sightingRange?: number;

  @ApiPropertyOptional({ example: 880, description: 'Начальная скорость пули' })
  muzzleVelocity?: number;

  @ApiPropertyOptional({ example: '{"stock":"PT-1","grip":"RK-4"}', description: 'JSON деталей сборки' })
  partsJson?: any;

  @ApiProperty({ example: '4ad44b5f-0c6f-4fb2-a4cc-7f55ff4a72ff', description: 'UUID оружия' })
  weaponId: string;

  @ApiProperty({ example: '58dbf3ef-ff07-4375-87cf-85519db55203', description: 'UUID автора' })
  authorId: string;

  @ApiProperty({ example: '2026-03-31T10:00:00.000Z', description: 'Дата создания' })
  createdAt: string;

  @ApiProperty({ example: '2026-03-31T10:00:00.000Z', description: 'Дата обновления' })
  updatedAt: string;
}
