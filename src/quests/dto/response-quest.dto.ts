import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class QuestResponseDto {
  @ApiProperty({ example: 'fdf2b0f4-c0c7-4458-9e4a-e1d45d2bc3fd', description: 'UUID квеста' })
  id: string;

  @ApiProperty({ example: 'Prapor', description: 'Торговец' })
  trader: string;

  @ApiProperty({ example: 'Debut', description: 'Название квеста' })
  name: string;

  @ApiProperty({ example: 'Убить 5 Scav', description: 'Цель квеста' })
  objective: string;

  @ApiPropertyOptional({ example: '5 уровень', description: 'Требования' })
  requirements?: string;

  @ApiPropertyOptional({ example: 'Опыт и оружие', description: 'Награды' })
  rewards?: string;

  @ApiPropertyOptional({ example: '8de7e8c4-e0ad-46ea-ac68-bad98271ce41', description: 'UUID карты' })
  mapId?: string;

  @ApiPropertyOptional({ example: 'https://example.com/quest.jpg', description: 'Ссылка на изображение' })
  imageUrl?: string;

  @ApiProperty({ example: '2026-03-31T10:00:00.000Z', description: 'Дата создания' })
  createdAt: string;

  @ApiProperty({ example: '2026-03-31T10:00:00.000Z', description: 'Дата обновления' })
  updatedAt: string;
}
