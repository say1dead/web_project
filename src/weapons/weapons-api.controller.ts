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

import { WeaponsService } from './weapons.service';
import { CreateWeaponDto } from './dto/create-weapon.dto';
import { UpdateWeaponDto } from './dto/update-weapon.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query';
import { WeaponResponseDto } from './dto/response-weapon.dto';
import { PaginatedWeaponsResponseDto } from './dto/paginated-response-weapon.dto';
import { PaginatedWeaponBuildsResponseDto } from '../weapon-builds/dto/paginated-response-weapon-build.dto';
import { WeaponBuildResponseDto } from '../weapon-builds/dto/response-weapon-build.dto';
import { buildPaginationLinkHeader } from '../common/links/pagination-link';
import {
  ApiBadRequestError,
  ApiConflictError,
  ApiInternalServerError,
  ApiNotFoundError,
} from '../common/dto/api-error-response';

@ApiTags('weapons')
@Controller('api/weapons')
export class WeaponsApiController {
  constructor(private readonly weaponsService: WeaponsService) {}

  @Get()
  @ApiOperation({ summary: 'Получить список оружия' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @ApiOkResponse({
    description: 'Список оружия успешно получен',
    type: PaginatedWeaponsResponseDto,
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
    '/api/weapons?page=0&limit=10',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/weapons?page=1&limit=10',
  )
  async findAll(
    @Query() query: PaginationQueryDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.weaponsService.findAllPaginated(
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

  @Get(':id/weapon-builds')
  @ApiOperation({ summary: 'Получить все сборки для оружия' })
  @ApiParam({ name: 'id', description: 'UUID оружия' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @ApiOkResponse({
    description: 'Список сборок оружия получен',
    type: PaginatedWeaponBuildsResponseDto,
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
    '/api/weapons/invalid-uuid/weapon-builds?page=1&limit=10',
  )
  @ApiNotFoundError(
    'Оружие не найдено',
    'Оружие не найдено',
    '/api/weapons/{weaponId}/weapon-builds',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/weapons/{weaponId}/weapon-builds',
  )
  async findWeaponBuilds(
    @Param('id', ParseUUIDPipe) id: string,
    @Query() query: PaginationQueryDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.weaponsService.findWeaponBuildsByWeaponPaginated(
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

  @Get(':weaponId/weapon-builds/:buildId')
  @ApiOperation({ summary: 'Получить конкретную сборку оружия' })
  @ApiParam({ name: 'weaponId', description: 'UUID оружия' })
  @ApiParam({ name: 'buildId', description: 'UUID сборки' })
  @ApiOkResponse({
    description: 'Сборка оружия найдена',
    type: WeaponBuildResponseDto,
  })
  @ApiBadRequestError(
    'Некорректный UUID',
    ['Validation failed (uuid is expected)'],
    '/api/weapons/invalid-uuid/weapon-builds/invalid-uuid',
  )
  @ApiNotFoundError(
    'Оружие или сборка не найдены',
    'Оружие или сборка не найдены',
    '/api/weapons/{weaponId}/weapon-builds/{buildId}'
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/weapons/{weaponId}/weapon-builds/{buildId}'
  )
  async findOneWeaponBuild(
    @Param('weaponId', ParseUUIDPipe) weaponId: string,
    @Param('buildId', ParseUUIDPipe) buildId: string,
  ) {
    return this.weaponsService.findOneWeaponBuildByWeapon(weaponId, buildId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить оружие по id' })
  @ApiParam({ name: 'id', description: 'UUID оружия' })
  @ApiOkResponse({ description: 'Оружие найдено', type: WeaponResponseDto })
  @ApiBadRequestError(
    'Некорректный UUID',
    ['Validation failed (uuid is expected)'],
    '/api/weapons/invalid-uuid',
  )
  @ApiNotFoundError(
    'Оружие не найдено',
    'Оружие не найдено',
    '/api/weapons/{weaponId}'
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/weapons/{weaponId}'
  )
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.weaponsService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Создать оружие' })
  @ApiBody({ type: CreateWeaponDto })
  @ApiCreatedResponse({ description: 'Оружие создано', type: WeaponResponseDto })
  @ApiBadRequestError(
    'Некорректное тело запроса',
    ['name should not be empty'],
    '/api/weapons',
  )
  @ApiConflictError(
    'Оружие с таким именем уже существует',
    'Оружие с таким именем уже существует',
    '/api/weapons',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/weapons',
  )
  async create(@Body() dto: CreateWeaponDto) {
    return this.weaponsService.create(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Обновить оружие' })
  @ApiParam({ name: 'id', description: 'UUID оружия' })
  @ApiBody({ type: UpdateWeaponDto })
  @ApiOkResponse({ description: 'Оружие обновлено', type: WeaponResponseDto })
  @ApiBadRequestError(
    'Некорректные данные',
    ['Validation failed (uuid is expected)'],
    '/api/weapons/invalid-uuid',
  )
  @ApiNotFoundError(
    'Оружие не найдено',
    'Оружие не найдено',
    '/api/weapons/{weaponId}'
  )
  @ApiConflictError(
    'Конфликт данных',
    'Конфликт данных',
    '/api/weapons/{weaponId}'
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/weapons/{weaponId}'
  )
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateWeaponDto,
  ) {
    return this.weaponsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Удалить оружие' })
  @ApiParam({ name: 'id', description: 'UUID оружия' })
  @ApiOkResponse({ description: 'Оружие удалено', type: WeaponResponseDto })
  @ApiBadRequestError(
    'Некорректный UUID',
    ['Validation failed (uuid is expected)'],
    '/api/weapons/invalid-uuid',
  )
  @ApiNotFoundError(
    'Оружие не найдено',
    'Оружие не найдено',
    '/api/weapons/{weaponId}'
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/weapons/{weaponId}'
  )
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.weaponsService.remove(id);
  }
}