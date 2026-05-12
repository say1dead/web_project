import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsInt, IsUUID } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateWeaponBuildDto {
  @ApiProperty({ description: 'Название сборки', example: 'Бюджетная сборка M4A1' })
  @IsString()
  name: string;

  @ApiPropertyOptional({ description: 'Описание сборки', example: 'Сборка для раннего вайпа' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ description: 'Эргономика', example: 52 })
  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsInt()
  ergonomics?: number;

  @ApiPropertyOptional({ description: 'Отдача', example: 74 })
  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsInt()
  recoil?: number;

  @ApiPropertyOptional({ description: 'Дальность пристрелки', example: 100 })
  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsInt()
  sightingRange?: number;

  @ApiPropertyOptional({ description: 'Начальная скорость пули', example: 880 })
  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsInt()
  muzzleVelocity?: number;

  @ApiPropertyOptional({
    description: 'JSON со списком деталей сборки в виде строки',
    example: '{"stock":"PT-1","grip":"RK-4"}',
  })
  @IsOptional()
  @IsString()
  partsJson?: any;

  @ApiProperty({ description: 'UUID оружия', example: '4ad44b5f-0c6f-4fb2-a4cc-7f55ff4a72ff' })
  @IsUUID()
  weaponId: string;

  @ApiProperty({ description: 'UUID автора сборки', example: '58dbf3ef-ff07-4375-87cf-85519db55203' })
  @IsUUID()
  authorId: string;
}
