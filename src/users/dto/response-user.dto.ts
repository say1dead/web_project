import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class UserResponseDto {
  @ApiProperty({ example: '58dbf3ef-ff07-4375-87cf-85519db55203', description: 'UUID пользователя' })
  id: string;

  @ApiProperty({ example: 'user@example.com', description: 'Email пользователя' })
  email: string;

  @ApiPropertyOptional({ example: 'Kochurov', description: 'Имя пользователя' })
  name: string | null;

  @ApiPropertyOptional({ example: 'https://example.com/avatar.png', description: 'Ссылка на аватар' })
  avatarUrl: string | null;

  @ApiProperty({ example: 'user', description: 'Роль пользователя' })
  role: string;

  @ApiProperty({ example: '2026-03-31T10:00:00.000Z', description: 'Дата создания' })
  createdAt: string;

  @ApiProperty({ example: '2026-03-31T10:00:00.000Z', description: 'Дата обновления' })
  updatedAt: string;
}
