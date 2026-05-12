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

import { MapsService } from './maps.service';
import { CreateMapDto } from './dto/create-map.dto';
import { UpdateMapDto } from './dto/update-map.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query';
import { MapResponseDto } from './dto/response-map.dto';
import { PaginatedMapsResponseDto } from './dto/paginated-response-map.dto';
import { PaginatedQuestsResponseDto } from '../quests/dto/paginated-response-quest.dto';
import { QuestResponseDto } from '../quests/dto/response-quest.dto';
import { buildPaginationLinkHeader } from '../common/links/pagination-link';
import {
  ApiBadRequestError,
  ApiConflictError,
  ApiInternalServerError,
  ApiNotFoundError,
} from '../common/dto/api-error-response';

@ApiTags('maps')
@Controller('api/maps')
export class MapsApiController {
  constructor(private readonly mapsService: MapsService) {}

  @Get()
  @ApiOperation({ summary: 'Получить список карт' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @ApiOkResponse({
    description: 'Список карт успешно получен',
    type: PaginatedMapsResponseDto,
    headers: {
      Link: {
        description: 'Ссылки на страницы пагинации',
        schema: { type: 'string' },
      },
    },
  })
  @ApiBadRequestError(
    'Некорректные параметры',
    ['page must not be less than 1'],
    '/api/maps?page=0&limit=10',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/maps?page=1&limit=10',
  )
  async findAll(
    @Query() query: PaginationQueryDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.mapsService.findAllPaginated(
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

  @Get(':id/quests')
  @ApiOperation({ summary: 'Получить все квесты карты' })
  @ApiParam({ name: 'id', description: 'UUID карты' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @ApiOkResponse({
    description: 'Список квестов карты получен',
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
    ['Validation failed (uuid is expected)'],
    '/api/maps/invalid-uuid/quests?page=1&limit=10',
  )
  @ApiNotFoundError(
    'Карта не найдена',
    'Карта не найдена',
    '/api/maps/{mapId}/quests',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/maps/{mapId}/quests',
  )
  async findMapQuests(
    @Param('id', ParseUUIDPipe) id: string,
    @Query() query: PaginationQueryDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.mapsService.findQuestsByMapPaginated(
      id,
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

  @Get(':mapId/quests/:questId')
  @ApiOperation({ summary: 'Получить конкретный квест карты' })
  @ApiParam({ name: 'mapId', description: 'UUID карты' })
  @ApiParam({ name: 'questId', description: 'UUID квеста' })
  @ApiOkResponse({ description: 'Квест карты найден', type: QuestResponseDto })
  @ApiBadRequestError(
    'Некорректный UUID',
    ['Validation failed (uuid is expected)'],
    '/api/maps/invalid-uuid/quests/invalid-uuid',
  )
  @ApiNotFoundError(
    'Карта или квест не найдены',
    'Карта или квест не найдены',
    '/api/maps/{mapId}/quests/{questId}',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/maps/{mapId}/quests/{questId}',
  )
  async findOneMapQuest(
    @Param('mapId', ParseUUIDPipe) mapId: string,
    @Param('questId', ParseUUIDPipe) questId: string,
  ) {
    return this.mapsService.findOneQuestByMap(mapId, questId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить карту по id' })
  @ApiParam({ name: 'id', description: 'UUID карты' })
  @ApiOkResponse({ description: 'Карта найдена', type: MapResponseDto })
  @ApiBadRequestError(
    'Некорректный UUID',
    ['Validation failed (uuid is expected)'],
    '/api/maps/invalid-uuid',
  )
  @ApiNotFoundError(
    'Карта не найдена',
    'Карта не найдена',
    '/api/maps/{mapId}',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/maps/{mapId}',
  )
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.mapsService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Создать карту' })
  @ApiBody({ type: CreateMapDto })
  @ApiCreatedResponse({ description: 'Карта создана', type: MapResponseDto })
  @ApiBadRequestError(
    'Некорректное тело запроса',
    ['name should not be empty'],
    '/api/maps',
  )
  @ApiConflictError(
    'Карта с таким именем уже существует',
    'Карта с таким именем уже существует',
    '/api/maps',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/maps',
  )
  async create(@Body() dto: CreateMapDto) {
    return this.mapsService.create(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Обновить карту' })
  @ApiParam({ name: 'id', description: 'UUID карты' })
  @ApiBody({ type: UpdateMapDto })
  @ApiOkResponse({ description: 'Карта обновлена', type: MapResponseDto })
  @ApiBadRequestError(
    'Некорректные данные',
    ['Validation failed (uuid is expected)'],
    '/api/maps/invalid-uuid',
  )
  @ApiNotFoundError(
    'Карта не найдена',
    'Карта не найдена',
    '/api/maps/{mapId}',
  )
  @ApiConflictError(
    'Конфликт данных',
    'Конфликт данных',
    '/api/maps/{mapId}',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/maps/{mapId}',
  )
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateMapDto,
  ) {
    return this.mapsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Удалить карту' })
  @ApiParam({ name: 'id', description: 'UUID карты' })
  @ApiOkResponse({ description: 'Карта удалена', type: MapResponseDto })
  @ApiBadRequestError(
    'Некорректный UUID',
    ['Validation failed (uuid is expected)'],
    '/api/maps/invalid-uuid',
  )
  @ApiNotFoundError(
    'Карта не найдена',
    'Карта не найдена',
    '/api/maps/{mapId}',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/maps/{mapId}',
  )
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.mapsService.remove(id);
  }
}