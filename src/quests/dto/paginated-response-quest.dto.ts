import { ApiProperty } from '@nestjs/swagger';
import { QuestResponseDto } from './response-quest.dto';

export class PaginatedQuestsResponseDto {
  @ApiProperty({ type: [QuestResponseDto], description: 'Список квестов на странице' })
  data: QuestResponseDto[];

  @ApiProperty({ example: 60, description: 'Общее количество записей' })
  total: number;

  @ApiProperty({ example: 1, description: 'Текущая страница' })
  page: number;

  @ApiProperty({ example: 10, description: 'Размер страницы' })
  limit: number;
}
