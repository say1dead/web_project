import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsNumber, Min, IsUrl } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateWeaponDto {
  @ApiProperty({ description: 'Название оружия', example: 'AK-74M' })
  @IsString()
  name: string;

  @ApiProperty({ description: 'Тип оружия', example: 'Штурмовая винтовка' })
  @IsString()
  type: string;

  @ApiProperty({ description: 'Калибр', example: '5.45x39' })
  @IsString()
  caliber: string;

  @ApiPropertyOptional({ description: 'Ссылка на изображение', example: 'https://example.com/ak74m.png' })
  @IsOptional()
  @IsUrl({}, { message: 'imageUrl must be a valid URL' })
  imageUrl?: string;

  @ApiPropertyOptional({ description: 'Вес оружия', example: 3.5, minimum: 0 })
  @IsOptional()
  @Transform(({ value }) => parseFloat(value))
  @IsNumber()
  @Min(0)
  weight?: number;

  @ApiPropertyOptional({ description: 'Вертикальная отдача', example: 78, minimum: 0 })
  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsNumber()
  @Min(0)
  recoilVert?: number;

  @ApiPropertyOptional({ description: 'Горизонтальная отдача', example: 210, minimum: 0 })
  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsNumber()
  @Min(0)
  recoilHor?: number;

  @ApiPropertyOptional({ description: 'Эргономика', example: 48, minimum: 0 })
  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsNumber()
  @Min(0)
  ergonomics?: number;
}
