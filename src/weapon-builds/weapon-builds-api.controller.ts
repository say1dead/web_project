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

import { WeaponBuildsService } from './weapon-builds.service';
import { CreateWeaponBuildDto } from './dto/create-weapon-build.dto';
import { UpdateWeaponBuildDto } from './dto/update-weapon-build.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query';
import { buildPaginationLinkHeader } from '../common/links/pagination-link';
import { PaginatedWeaponBuildsResponseDto } from './dto/paginated-response-weapon-build.dto';
import { WeaponBuildResponseDto } from './dto/response-weapon-build.dto';
import {
  ApiBadRequestError,
  ApiConflictError,
  ApiInternalServerError,
  ApiNotFoundError,
} from '../common/dto/api-error-response';

@ApiTags('weapon-builds')
@Controller('api/weapon-builds')
export class WeaponBuildsApiController {
  constructor(private readonly weaponBuildsService: WeaponBuildsService) {}

  @Get()
  @ApiOperation({ summary: 'Получить список сборок оружия' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @ApiOkResponse({
    description: 'Список сборок успешно получен',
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
    ['page must not be less than 1'],
    '/api/weapon-builds?page=0&limit=10',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/weapon-builds?page=1&limit=10',
  )
  async findAll(
    @Query() query: PaginationQueryDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.weaponBuildsService.findAllPaginated(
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
  @ApiOperation({ summary: 'Получить сборку по id' })
  @ApiParam({ name: 'id', description: 'UUID сборки' })
  @ApiOkResponse({
    description: 'Сборка найдена',
    type: WeaponBuildResponseDto,
  })
  @ApiBadRequestError(
    'Некорректный UUID',
    ['Validation failed (uuid is expected)'],
    '/api/weapon-builds/invalid-uuid',
  )
  @ApiNotFoundError(
    'Сборка не найдена',
    'Сборка не найдена',
    '/api/weapon-builds/{buildId}',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/weapon-builds/{buildId}',
  )
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.weaponBuildsService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Создать сборку' })
  @ApiBody({ type: CreateWeaponBuildDto })
  @ApiCreatedResponse({
    description: 'Сборка создана',
    type: WeaponBuildResponseDto,
  })
  @ApiBadRequestError(
    'Некорректное тело запроса',
    ['title should not be empty'],
    '/api/weapon-builds',
  )
  @ApiNotFoundError(
    'Оружие или автор не найдены',
    'Оружие или автор не найдены',
    '/api/weapon-builds',
  )
  @ApiConflictError(
    'Конфликт данных',
    'Конфликт данных',
    '/api/weapon-builds',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/weapon-builds',
  )
  async create(@Body() dto: CreateWeaponBuildDto) {
    return this.weaponBuildsService.create(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Обновить сборку' })
  @ApiParam({ name: 'id', description: 'UUID сборки' })
  @ApiBody({ type: UpdateWeaponBuildDto })
  @ApiOkResponse({
    description: 'Сборка обновлена',
    type: WeaponBuildResponseDto,
  })
  @ApiBadRequestError(
    'Некорректные данные',
    ['Validation failed (uuid is expected)'],
    '/api/weapon-builds/invalid-uuid',
  )
  @ApiNotFoundError(
    'Сборка, оружие или автор не найдены',
    'Сборка, оружие или автор не найдены',
    '/api/weapon-builds/{buildId}',
  )
  @ApiConflictError(
    'Конфликт данных',
    'Конфликт данных',
    '/api/weapon-builds/{buildId}',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/weapon-builds/{buildId}'
  )
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateWeaponBuildDto,
  ) {
    return this.weaponBuildsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Удалить сборку' })
  @ApiParam({ name: 'id', description: 'UUID сборки' })
  @ApiOkResponse({
    description: 'Сборка удалена',
    type: WeaponBuildResponseDto,
  })
  @ApiBadRequestError(
    'Некорректный UUID',
    ['Validation failed (uuid is expected)'],
    '/api/weapon-builds/invalid-uuid',
  )
  @ApiNotFoundError(
    'Сборка не найдена',
    'Сборка не найдена',
    '/api/weapon-builds/{buildId}'
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/weapon-builds/{buildId}'
  )
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.weaponBuildsService.remove(id);
  }
}