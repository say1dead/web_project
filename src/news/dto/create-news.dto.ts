import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsUUID, IsDateString, IsUrl } from 'class-validator';

export class CreateNewsDto {
  @ApiProperty({ description: 'Заголовок новости', example: 'Обновление 1.0.4' })
  @IsString()
  title: string;

  @ApiProperty({ description: 'Текст новости', example: 'Полное содержание новости' })
  @IsString()
  content: string;

  @ApiPropertyOptional({ description: 'Ссылка на изображение', example: 'https://example.com/news.jpg' })
  @IsOptional()
  @IsUrl({}, { message: 'imageUrl must be a valid URL' })
  imageUrl?: string;

  @ApiPropertyOptional({ description: 'Дата публикации', example: '2026-03-31T10:00:00.000Z' })
  @IsOptional()
  @IsDateString()
  publishedAt?: string;

  @ApiProperty({ description: 'UUID автора новости', example: '58dbf3ef-ff07-4375-87cf-85519db55203' })
  @IsUUID()
  authorId: string;
}
