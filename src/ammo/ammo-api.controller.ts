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

import { AmmoService } from './ammo.service';
import { CreateAmmoDto } from './dto/create-ammo.dto';
import { UpdateAmmoDto } from './dto/update-ammo.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query';
import { AmmoResponseDto } from './dto/response-ammo.dto';
import { PaginatedAmmoResponseDto } from './dto/paginated-response-ammo.dto';
import { buildPaginationLinkHeader } from '../common/links/pagination-link';
import {
  ApiBadRequestError,
  ApiConflictError,
  ApiInternalServerError,
  ApiNotFoundError,
} from '../common/dto/api-error-response';

@ApiTags('ammo')
@Controller('api/ammo')
export class AmmoApiController {
  constructor(private readonly ammoService: AmmoService) {}

  @Get()
  @ApiOperation({ summary: 'Получить список патронов' })
  @ApiQuery({
    name: 'page',
    required: false,
    example: 1,
    description: 'Номер страницы',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    example: 10,
    description: 'Размер страницы',
  })
  @ApiOkResponse({
    description: 'Список патронов успешно получен',
    type: PaginatedAmmoResponseDto,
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
    '/api/ammo?page=0&limit=10',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/ammo?page=1&limit=10',
  )
  async findAll(
    @Query() query: PaginationQueryDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.ammoService.findAllPaginated(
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
  @ApiOperation({ summary: 'Получить патрон по id' })
  @ApiParam({ name: 'id', description: 'UUID патрона' })
  @ApiOkResponse({ description: 'Патрон найден', type: AmmoResponseDto })
  @ApiBadRequestError(
    'Некорректный UUID',
    ['Validation failed (uuid is expected)'],
    '/api/ammo/invalid-uuid',
  )
  @ApiNotFoundError(
    'Патрон не найден',
    'Патрон не найден',
    '/api/ammo/{ammoId}',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/ammo/{ammoId}',
  )
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.ammoService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Создать новый патрон' })
  @ApiBody({ type: CreateAmmoDto })
  @ApiCreatedResponse({
    description: 'Патрон успешно создан',
    type: AmmoResponseDto,
  })
  @ApiBadRequestError(
    'Некорректное тело запроса',
    ['name should not be empty'],
    '/api/ammo',
  )
  @ApiConflictError(
    'Патрон с такими данными уже существует',
    'Патрон с такими данными уже существует',
    '/api/ammo',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/ammo',
  )
  async create(@Body() dto: CreateAmmoDto) {
    return this.ammoService.create(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Обновить патрон' })
  @ApiParam({ name: 'id', description: 'UUID патрона' })
  @ApiBody({ type: UpdateAmmoDto })
  @ApiOkResponse({ description: 'Патрон обновлён', type: AmmoResponseDto })
  @ApiBadRequestError(
    'Некорректные данные запроса',
    ['Validation failed (uuid is expected)'],
    '/api/ammo/invalid-uuid',
  )
  @ApiNotFoundError(
    'Патрон не найден',
    'Патрон не найден',
    '/api/ammo/{ammoId}',
  )
  @ApiConflictError(
    'Нарушено ограничение уникальности',
    'Нарушено ограничение уникальности',
    '/api/ammo/{ammoId}',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/ammo/{ammoId}',
  )
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateAmmoDto,
  ) {
    return this.ammoService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Удалить патрон' })
  @ApiParam({ name: 'id', description: 'UUID патрона' })
  @ApiOkResponse({ description: 'Патрон удалён', type: AmmoResponseDto })
  @ApiBadRequestError(
    'Некорректный UUID',
    ['Validation failed (uuid is expected)'],
    '/api/ammo/invalid-uuid',
  )
  @ApiNotFoundError(
    'Патрон не найден',
    'Патрон не найден',
    '/api/ammo/{ammoId}',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/ammo/{ammoId}',
  )
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.ammoService.remove(id);
  }
}