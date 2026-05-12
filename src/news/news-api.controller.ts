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

import { NewsService } from './news.service';
import { CreateNewsDto } from './dto/create-news.dto';
import { UpdateNewsDto } from './dto/update-news.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query';
import { NewsResponseDto } from './dto/response-news.dto';
import { PaginatedNewsResponseDto } from './dto/paginated-response-news.dto';
import { buildPaginationLinkHeader } from '../common/links/pagination-link';
import {
  ApiBadRequestError,
  ApiConflictError,
  ApiInternalServerError,
  ApiNotFoundError,
} from '../common/dto/api-error-response';

@ApiTags('news')
@Controller('api/news')
export class NewsApiController {
  constructor(private readonly newsService: NewsService) {}

  @Get()
  @ApiOperation({ summary: 'Получить список новостей' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @ApiOkResponse({
    description: 'Список новостей успешно получен',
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
    ['page must not be less than 1'],
    '/api/news?page=0&limit=10',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/news?page=1&limit=10',
  )
  async findAll(
    @Query() query: PaginationQueryDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.newsService.findAllPaginated(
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
  @ApiOperation({ summary: 'Получить новость по id' })
  @ApiParam({ name: 'id', description: 'UUID новости' })
  @ApiOkResponse({ description: 'Новость найдена', type: NewsResponseDto })
  @ApiBadRequestError(
    'Некорректный UUID',
    ['Validation failed (uuid is expected)'],
    '/api/news/invalid-uuid',
  )
  @ApiNotFoundError(
    'Новость не найдена',
    'Новость не найдена',
    '/api/news/{newsId}',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/news/{newsId}',
  )
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.newsService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Создать новость' })
  @ApiBody({ type: CreateNewsDto })
  @ApiCreatedResponse({ description: 'Новость создана', type: NewsResponseDto })
  @ApiBadRequestError(
    'Некорректное тело запроса',
    ['title should not be empty'],
    '/api/news',
  )
  @ApiNotFoundError(
    'Автор не найден',
    'Автор не найден',
    '/api/news',
  )
  @ApiConflictError(
    'Конфликт данных',
    'Конфликт данных',
    '/api/news',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/news',
  )
  async create(@Body() dto: CreateNewsDto) {
    return this.newsService.create(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Обновить новость' })
  @ApiParam({ name: 'id', description: 'UUID новости' })
  @ApiBody({ type: UpdateNewsDto })
  @ApiOkResponse({ description: 'Новость обновлена', type: NewsResponseDto })
  @ApiBadRequestError(
    'Некорректные данные',
    ['Validation failed (uuid is expected)'],
    '/api/news/invalid-uuid',
  )
  @ApiNotFoundError(
    'Новость или автор не найдены',
    'Новость или автор не найдены',
    '/api/news/{newsId}',
  )
  @ApiConflictError(
    'Конфликт данных',
    'Конфликт данных',
    '/api/news/{newsId}',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/news/{newsId}',
  )
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateNewsDto,
  ) {
    return this.newsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Удалить новость' })
  @ApiParam({ name: 'id', description: 'UUID новости' })
  @ApiOkResponse({ description: 'Новость удалена', type: NewsResponseDto })
  @ApiBadRequestError(
    'Некорректный UUID',
    ['Validation failed (uuid is expected)'],
    '/api/news/invalid-uuid',
  )
  @ApiNotFoundError(
    'Новость не найдена',
    'Новость не найдена',
    '/api/news/{newsId}',
  )
  @ApiInternalServerError(
    'Внутренняя ошибка сервера',
    'Internal server error',
    '/api/news/{newsId}',
  )
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.newsService.remove(id);
  }
}