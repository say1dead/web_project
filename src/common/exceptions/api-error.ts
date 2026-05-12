import { ApiProperty } from '@nestjs/swagger';

export class ApiErrorResponseDto {
  @ApiProperty({ example: 404, description: 'HTTP статус-код ошибки' })
  statusCode: number;

  @ApiProperty({
    example: 'Resource not found',
    description: 'Текст ошибки или массив сообщений валидации',
    oneOf: [{ type: 'string' }, { type: 'array', items: { type: 'string' } }],
  })
  message: string | string[];

  @ApiProperty({
    example: '2026-03-31T10:30:00.000Z',
    description: 'Время формирования ответа',
  })
  timestamp: string;

  @ApiProperty({
    example: '/api/ammo/2f3bc39d-8d78-4d0d-98c3-6a3ec1c3790b',
    description: 'Путь запроса',
  })
  path: string;
}
