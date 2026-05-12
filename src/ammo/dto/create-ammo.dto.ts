import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsString, IsInt, IsOptional, IsNumber, Min } from 'class-validator';

export class CreateAmmoDto {
  @ApiProperty({ description: 'Калибр патрона', example: '5.45x39' })
  @IsString()
  caliber: string;

  @ApiProperty({ description: 'Название патрона', example: '7N39' })
  @IsString()
  name: string;

  @ApiProperty({ description: 'Урон', example: 62, minimum: 0 })
  @Transform(({ value }) => parseInt(value, 10))
  @IsInt()
  @Min(0)
  damage: number;

  @ApiProperty({ description: 'Пробитие', example: 52, minimum: 0 })
  @Transform(({ value }) => parseInt(value, 10))
  @IsInt()
  @Min(0)
  penetration: number;

  @ApiProperty({ description: 'Урон по броне', example: 60, minimum: 0 })
  @Transform(({ value }) => parseInt(value, 10))
  @IsInt()
  @Min(0)
  armorDamage: number;

  @ApiPropertyOptional({ description: 'Модификатор точности', example: 15.5 })
  @IsOptional()
  @Transform(({ value }) => parseFloat(value))
  @IsNumber()
  accuracy?: number;

  @ApiPropertyOptional({ description: 'Модификатор отдачи', example: -5.0 })
  @IsOptional()
  @Transform(({ value }) => parseFloat(value))
  @IsNumber()
  recoil?: number;

  @ApiPropertyOptional({ description: 'Начальная скорость пули', example: 915 })
  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsInt()
  initialSpeed?: number;
}
