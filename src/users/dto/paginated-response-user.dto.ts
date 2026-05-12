import { ApiProperty } from '@nestjs/swagger';
import { UserResponseDto } from './response-user.dto';

export class PaginatedUsersResponseDto {
  @ApiProperty({ type: [UserResponseDto], description: 'Список пользователей на странице' })
  data: UserResponseDto[];

  @ApiProperty({ example: 35, description: 'Общее количество записей' })
  total: number;

  @ApiProperty({ example: 1, description: 'Текущая страница' })
  page: number;

  @ApiProperty({ example: 10, description: 'Размер страницы' })
  limit: number;
}
