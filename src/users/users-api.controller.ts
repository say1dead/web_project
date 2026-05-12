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

import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query';
import { UserResponseDto } from './dto/response-user.dto';
import { PaginatedUsersResponseDto } from './dto/paginated-response-user.dto';
import { PaginatedNewsResponseDto } from '../news/dto/paginated-response-news.dto';
import { NewsResponseDto } from '../news/dto/response-news.dto';
import { PaginatedWeaponBuildsResponseDto } from '../weapon-builds/dto/paginated-response-weapon-build.dto';
import { WeaponBuildResponseDto } from '../weapon-builds/dto/response-weapon-build.dto';
import { buildPaginationLinkHeader } from '../common/links/pagination-link';
import {
  ApiBadRequestError,
  ApiConflictError,
  ApiInternalServerError,
  ApiNotFoundError,
} from '../common/dto/api-error-response';

@ApiTags('users')
@Controller('api/users')
export class UsersApiController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @ApiOperation({ summary: 'Получить список пользователей' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @ApiOkResponse({
    description: 'Список пользователей успешно получен',
    type: PaginatedUsersResponseDto,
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
    '/api/users?page=0&limit=10',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/users?page=1&limit=10',
  )
  async findAll(
    @Query() query: PaginationQueryDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.usersService.findAllPaginated(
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

  @Get(':id/news')
  @ApiOperation({ summary: 'Получить все новости пользователя' })
  @ApiParam({ name: 'id', description: 'UUID пользователя' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @ApiOkResponse({
    description: 'Список новостей пользователя получен',
    type: PaginatedNewsResponseDto,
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
    '/api/users/invalid-uuid/news?page=1&limit=10',
  )
  @ApiNotFoundError(
    'Пользователь не найден',
    'Пользователь не найден',
    '/api/users/{userId}/news',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/weapon-builds/{userId}/news',
  )
  async findUserNews(
    @Param('id', ParseUUIDPipe) id: string,
    @Query() query: PaginationQueryDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.usersService.findNewsByUserPaginated(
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

  @Get(':userId/news/:newsId')
  @ApiOperation({ summary: 'Получить конкретную новость пользователя' })
  @ApiParam({ name: 'userId', description: 'UUID пользователя' })
  @ApiParam({ name: 'newsId', description: 'UUID новости' })
  @ApiOkResponse({
    description: 'Новость пользователя найдена',
    type: NewsResponseDto,
  })
  @ApiBadRequestError(
    'Некорректный UUID',
    ['Validation failed (uuid is expected)'],
    '/api/users/invalid-uuid/news/invalid-uuid',
  )
  @ApiNotFoundError(
    'Пользователь или новость не найдены',
    'Пользователь или новость не найдены',
    '/api/weapon-builds/{userId}/news/{newsId}',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/weapon-builds/{userId}/news/{newsId}',
  )
  async findOneUserNews(
    @Param('userId', ParseUUIDPipe) userId: string,
    @Param('newsId', ParseUUIDPipe) newsId: string,
  ) {
    return this.usersService.findOneNewsByUser(userId, newsId);
  }

  @Get(':id/weapon-builds')
  @ApiOperation({ summary: 'Получить все сборки пользователя' })
  @ApiParam({ name: 'id', description: 'UUID пользователя' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @ApiOkResponse({
    description: 'Список сборок пользователя получен',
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
    '/api/users/invalid-uuid/weapon-builds?page=1&limit=10',
  )
  @ApiNotFoundError(
    'Пользователь не найден',
    'Пользователь не найден',
    '/api/users/{userId}/weapon-builds',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/users/{userId}/weapon-builds',
  )
  async findUserWeaponBuilds(
    @Param('id', ParseUUIDPipe) id: string,
    @Query() query: PaginationQueryDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.usersService.findWeaponBuildsByUserPaginated(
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

  @Get(':userId/weapon-builds/:buildId')
  @ApiOperation({ summary: 'Получить конкретную сборку пользователя' })
  @ApiParam({ name: 'userId', description: 'UUID пользователя' })
  @ApiParam({ name: 'buildId', description: 'UUID сборки' })
  @ApiOkResponse({
    description: 'Сборка пользователя найдена',
    type: WeaponBuildResponseDto,
  })
  @ApiBadRequestError(
    'Некорректный UUID',
    ['Validation failed (uuid is expected)'],
    '/api/users/invalid-uuid/weapon-builds/invalid-uuid',
  )
  @ApiNotFoundError(
    'Пользователь или сборка не найдены',
    'Пользователь или сборка не найдены',
    '/api/users/{userId}/weapon-builds/{buildId}',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/users/{userId}/weapon-builds/{buildId}',
  )
  async findOneUserWeaponBuild(
    @Param('userId', ParseUUIDPipe) userId: string,
    @Param('buildId', ParseUUIDPipe) buildId: string,
  ) {
    return this.usersService.findOneWeaponBuildByUser(userId, buildId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить пользователя по id' })
  @ApiParam({ name: 'id', description: 'UUID пользователя' })
  @ApiOkResponse({ description: 'Пользователь найден', type: UserResponseDto })
  @ApiBadRequestError(
    'Некорректный UUID',
    ['Validation failed (uuid is expected)'],
    '/api/users/invalid-uuid',
  )
  @ApiNotFoundError(
    'Пользователь не найден',
    'Пользователь не найден',
    '/api/users/{userId}',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/users/{userId}',
  )
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.usersService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Создать пользователя' })
  @ApiBody({ type: CreateUserDto })
  @ApiCreatedResponse({
    description: 'Пользователь создан',
    type: UserResponseDto,
  })
  @ApiBadRequestError(
    'Некорректное тело запроса',
    ['email must be an email'],
    '/api/users',
  )
  @ApiConflictError(
    'Пользователь с таким email уже существует',
    'Пользователь с таким email уже существует',
    '/api/users',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/users',
  )
  async create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Обновить пользователя' })
  @ApiParam({ name: 'id', description: 'UUID пользователя' })
  @ApiBody({ type: UpdateUserDto })
  @ApiOkResponse({
    description: 'Пользователь обновлён',
    type: UserResponseDto,
  })
  @ApiBadRequestError(
    'Некорректные данные',
    ['Validation failed (uuid is expected)'],
    '/api/users/invalid-uuid',
  )
  @ApiNotFoundError(
    'Пользователь не найден',
    'Пользователь не найден',
    '/api/users/{userId}',
  )
  @ApiConflictError(
    'Email уже занят',
    'Email уже занят',
    '/api/users/{userId}',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/users/{userid}',
  )
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateUserDto,
  ) {
    return this.usersService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Удалить пользователя' })
  @ApiParam({ name: 'id', description: 'UUID пользователя' })
  @ApiOkResponse({
    description: 'Пользователь удалён',
    type: UserResponseDto,
  })
  @ApiBadRequestError(
    'Некорректный UUID',
    ['Validation failed (uuid is expected)'],
    '/api/users/invalid-uuid',
  )
  @ApiNotFoundError(
    'Пользователь не найден',
    'Пользователь не найден',
    '/api/users/{userId}',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/users/{userId}',
  )
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.usersService.remove(id);
  }
}