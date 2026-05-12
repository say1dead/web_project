import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class MapResponseDto {
  @ApiProperty({ example: '8de7e8c4-e0ad-46ea-ac68-bad98271ce41', description: 'UUID карты' })
  id: string;

  @ApiProperty({ example: 'Customs', description: 'Название карты' })
  name: string;

  @ApiPropertyOptional({ example: 'Промышленная зона с общежитиями', description: 'Описание карты' })
  description?: string;

  @ApiPropertyOptional({ example: 'https://example.com/customs.png', description: 'Ссылка на изображение карты' })
  imageUrl?: string;

  @ApiProperty({ example: '2026-03-31T10:00:00.000Z', description: 'Дата создания' })
  createdAt: string;

  @ApiProperty({ example: '2026-03-31T10:00:00.000Z', description: 'Дата обновления' })
  updatedAt: string;
}
