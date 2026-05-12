import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class NewsResponseDto {
  @ApiProperty({ example: 'cb262d37-818d-41f9-a2b4-3eff98a6ec2c', description: 'UUID новости' })
  id: string;

  @ApiProperty({ example: 'Wipe 0.16 announced', description: 'Заголовок новости' })
  title: string;

  @ApiProperty({ example: 'Полное содержание новости', description: 'Текст новости' })
  content: string;

  @ApiPropertyOptional({ example: 'https://example.com/news.jpg', description: 'Ссылка на изображение' })
  imageUrl?: string;

  @ApiPropertyOptional({ example: '2026-03-31T10:00:00.000Z', description: 'Дата публикации' })
  publishedAt?: string;

  @ApiProperty({ example: '58dbf3ef-ff07-4375-87cf-85519db55203', description: 'UUID автора' })
  authorId: string;

  @ApiProperty({ example: '2026-03-31T10:00:00.000Z', description: 'Дата создания' })
  createdAt: string;

  @ApiProperty({ example: '2026-03-31T10:00:00.000Z', description: 'Дата обновления' })
  updatedAt: string;
}
