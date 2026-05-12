import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiExtraModels,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiResponseOptions,
  getSchemaPath,
} from '@nestjs/swagger';
import { ApiErrorResponseDto } from '../exceptions/api-error';

type ErrorMessage = string | string[];

function buildErrorSchema(
  statusCode: number,
  message: ErrorMessage,
  path: string,
  description: string,
): ApiResponseOptions {
  return {
    description,
    schema: {
      allOf: [
        { $ref: getSchemaPath(ApiErrorResponseDto) },
        {
          example: {
            statusCode,
            message,
            timestamp: '2026-04-01T12:00:00.000Z',
            path,
          },
        },
      ],
    },
  };
}

export function ApiBadRequestError(
  description = 'Некорректный запрос',
  message: ErrorMessage = ['Некорректный запрос'],
  path = '/api/resource',
) {
  return applyDecorators(
    ApiExtraModels(ApiErrorResponseDto),
    ApiBadRequestResponse(buildErrorSchema(400, message, path, description)),
  );
}

export function ApiNotFoundError(
  description = 'Ресурс не найден',
  message: ErrorMessage = 'Ресурс не найден',
  path = '/api/resource',
) {
  return applyDecorators(
    ApiExtraModels(ApiErrorResponseDto),
    ApiNotFoundResponse(buildErrorSchema(404, message, path, description)),
  );
}

export function ApiConflictError(
  description = 'Конфликт данных',
  message: ErrorMessage = 'Конфликт данных',
  path = '/api/resource',
) {
  return applyDecorators(
    ApiExtraModels(ApiErrorResponseDto),
    ApiConflictResponse(buildErrorSchema(409, message, path, description)),
  );
}

export function ApiInternalServerError(
  description = 'Внутренняя ошибка сервера',
  message: ErrorMessage = 'Internal server error',
  path = '/api/resource',
) {
  return applyDecorators(
    ApiExtraModels(ApiErrorResponseDto),
    ApiInternalServerErrorResponse(
      buildErrorSchema(500, message, path, description),
    ),
  );
}