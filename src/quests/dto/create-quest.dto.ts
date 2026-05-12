import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsUUID, IsUrl } from 'class-validator';

export class CreateQuestDto {
  @ApiProperty({ description: 'Имя торговца', example: 'Прапор' })
  @IsString()
  trader: string;

  @ApiProperty({ description: 'Название квеста', example: 'Проверка на вшивость' })
  @IsString()
  name: string;

  @ApiProperty({ description: 'Цель квеста', example: 'Достать золотые часы' })
  @IsString()
  objective: string;

  @ApiPropertyOptional({ description: 'Требования', example: '5 уровень' })
  @IsOptional()
  @IsString()
  requirements?: string;

  @ApiPropertyOptional({ description: 'Награды', example: 'Опыт и оружие' })
  @IsOptional()
  @IsString()
  rewards?: string;

  @ApiPropertyOptional({ description: 'UUID карты', example: '8de7e8c4-e0ad-46ea-ac68-bad98271ce41' })
  @IsOptional()
  @IsUUID()
  mapId?: string;

  @ApiPropertyOptional({ description: 'Ссылка на изображение', example: 'https://example.com/quest.jpg' })
  @IsOptional()
  @IsUrl({}, { message: 'imageUrl must be a valid URL' })
  imageUrl?: string;
}
