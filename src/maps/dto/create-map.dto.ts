import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsUrl } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateMapDto {
  @ApiProperty({ description: 'Название карты', example: 'Таможня' })
  @IsString()
  name: string;

  @ApiPropertyOptional({ description: 'Описание карты', example: 'Тут кароче решала, иногда партизан и гуны' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ description: 'Ссылка на изображение карты', example: 'https://example.com/customs.png' })
  @IsOptional()
  @IsUrl({ require_tld: false })
  @Transform(({ value }) => value?.trim())
  imageUrl?: string;
}
