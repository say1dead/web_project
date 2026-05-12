import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AmmoResponseDto {
  @ApiProperty({ example: '0d5a8fdd-f71f-4e46-97c8-72c5d0fe6104', description: 'UUID патрона' })
  id: string;

  @ApiProperty({ example: '5.45x39', description: 'Калибр патрона' })
  caliber: string;

  @ApiProperty({ example: '7N39', description: 'Название патрона' })
  name: string;

  @ApiProperty({ example: 62, description: 'Урон' })
  damage: number;

  @ApiProperty({ example: 52, description: 'Пробитие' })
  penetration: number;

  @ApiProperty({ example: 60, description: 'Урон по броне' })
  armorDamage: number;

  @ApiPropertyOptional({ example: 15.5, description: 'Модификатор точности' })
  accuracy?: number;

  @ApiPropertyOptional({ example: -5, description: 'Модификатор отдачи' })
  recoil?: number;

  @ApiPropertyOptional({ example: 915, description: 'Начальная скорость пули' })
  initialSpeed?: number;

  @ApiProperty({ example: '2026-03-31T10:00:00.000Z', description: 'Дата создания' })
  createdAt: string;

  @ApiProperty({ example: '2026-03-31T10:00:00.000Z', description: 'Дата обновления' })
  updatedAt: string;
}
