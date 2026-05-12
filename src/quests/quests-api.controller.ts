import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  Req,
  Res,
} from '@nestjs/common';
import type { Request, Response } from 'express';

import {
  ApiBody,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';

import { QuestsService } from './quests.service';
import { CreateQuestDto } from './dto/create-quest.dto';
import { UpdateQuestDto } from './dto/update-quest.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query';
import { QuestResponseDto } from './dto/response-quest.dto';
import { PaginatedQuestsResponseDto } from './dto/paginated-response-quest.dto';
import { buildPaginationLinkHeader } from '../common/links/pagination-link';
import {
  ApiBadRequestError,
  ApiConflictError,
  ApiInternalServerError,
  ApiNotFoundError,
} from '../common/dto/api-error-response';

@ApiTags('quests')
@Controller('api/quests')
export class QuestsApiController {
  constructor(private readonly questsService: QuestsService) {}

  @Get()
  @ApiOperation({ summary: 'Получить список квестов' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @ApiOkResponse({
    description: 'Список квестов успешно получен',
    type: PaginatedQuestsResponseDto,
    headers: {
      Link: {
        description: 'Ссылки на страницы пагинации',
        schema: { type: 'string' },
      },
    },
  })
  @ApiBadRequestError(
    'Некорректные параметры запроса',
    ['page must not be less than 1'],
    '/api/quests?page=0&limit=10',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/quests?page=1&limit=10',
  )
  async findAll(
    @Query() query: PaginationQueryDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.questsService.findAllPaginated(
      query.page,
      query.limit,
    );
    const linkHeader = buildPaginationLinkHeader(
      req,
      result.page,
      result.limit,
      result.total,
    );

    if (linkHeader) {
      res.setHeader('Link', linkHeader);
    }

    return result;
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить квест по id' })
  @ApiParam({ name: 'id', description: 'UUID квеста' })
  @ApiOkResponse({ description: 'Квест найден', type: QuestResponseDto })
  @ApiBadRequestError(
    'Некорректный UUID',
    ['Validation failed (uuid is expected)'],
    '/api/quests/invalid-uuid',
  )
  @ApiNotFoundError(
    'Квест не найден',
    'Квест не найден',
    '/api/quests/2f3bc39d-8d78-4d0d-98c3-6a3ec1c3790b',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/quests/2f3bc39d-8d78-4d0d-98c3-6a3ec1c3790b',
  )
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.questsService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Создать квест' })
  @ApiBody({ type: CreateQuestDto })
  @ApiCreatedResponse({ description: 'Квест создан', type: QuestResponseDto })
  @ApiBadRequestError(
    'Некорректное тело запроса',
    ['name should not be empty'],
    '/api/quests',
  )
  @ApiNotFoundError(
    'Карта не найдена',
    'Карта не найдена',
    '/api/quests',
  )
  @ApiConflictError(
    'Квест с такой комбинацией trader + name уже существует',
    'Квест с такой комбинацией trader + name уже существует',
    '/api/quests',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/quests',
  )
  async create(@Body() dto: CreateQuestDto) {
    return this.questsService.create(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Обновить квест' })
  @ApiParam({ name: 'id', description: 'UUID квеста' })
  @ApiBody({ type: UpdateQuestDto })
  @ApiOkResponse({ description: 'Квест обновлён', type: QuestResponseDto })
  @ApiBadRequestError(
    'Некорректные данные',
    ['Validation failed (uuid is expected)'],
    '/api/quests/invalid-uuid',
  )
  @ApiNotFoundError(
    'Квест или карта не найдены',
    'Квест или карта не найдены',
    '/api/quests/2f3bc39d-8d78-4d0d-98c3-6a3ec1c3790b',
  )
  @ApiConflictError(
    'Конфликт данных',
    'Конфликт данных',
    '/api/quests/2f3bc39d-8d78-4d0d-98c3-6a3ec1c3790b',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/quests/2f3bc39d-8d78-4d0d-98c3-6a3ec1c3790b',
  )
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateQuestDto,
  ) {
    return this.questsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Удалить квест' })
  @ApiParam({ name: 'id', description: 'UUID квеста' })
  @ApiOkResponse({ description: 'Квест удалён', type: QuestResponseDto })
  @ApiBadRequestError(
    'Некорректный UUID',
    ['Validation failed (uuid is expected)'],
    '/api/quests/invalid-uuid',
  )
  @ApiNotFoundError(
    'Квест не найден',
    'Квест не найден',
    '/api/quests/2f3bc39d-8d78-4d0d-98c3-6a3ec1c3790b',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/quests/2f3bc39d-8d78-4d0d-98c3-6a3ec1c3790b',
  )
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.questsService.remove(id);
  }
}