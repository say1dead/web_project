import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class WeaponResponseDto {
  @ApiProperty({ example: '4ad44b5f-0c6f-4fb2-a4cc-7f55ff4a72ff', description: 'UUID оружия' })
  id: string;

  @ApiProperty({ example: 'AK-74M', description: 'Название оружия' })
  name: string;

  @ApiProperty({ example: 'Assault rifle', description: 'Тип оружия' })
  type: string;

  @ApiProperty({ example: '5.45x39', description: 'Калибр' })
  caliber: string;

  @ApiPropertyOptional({ example: 'https://example.com/ak74m.png', description: 'Ссылка на изображение' })
  imageUrl?: string;

  @ApiPropertyOptional({ example: 3.5, description: 'Вес оружия' })
  weight?: number;

  @ApiPropertyOptional({ example: 78, description: 'Вертикальная отдача' })
  recoilVert?: number;

  @ApiPropertyOptional({ example: 210, description: 'Горизонтальная отдача' })
  recoilHor?: number;

  @ApiPropertyOptional({ example: 48, description: 'Эргономика' })
  ergonomics?: number;

  @ApiProperty({ example: '2026-03-31T10:00:00.000Z', description: 'Дата создания' })
  createdAt: string;

  @ApiProperty({ example: '2026-03-31T10:00:00.000Z', description: 'Дата обновления' })
  updatedAt: string;
}
