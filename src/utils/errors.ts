import type { SerializedError } from '@reduxjs/toolkit';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

type RequestError = FetchBaseQueryError | SerializedError;

export function isNotFoundError(error: RequestError | undefined): boolean {
  return error !== undefined && 'status' in error && error.status === 404;
}

export function getErrorMessage(error: RequestError): string {
  if ('status' in error && error.status === 'FETCH_ERROR') {
    return 'Не удалось связаться с сервером. Проверьте интернет-соединение.';
  }

  if (isNotFoundError(error)) {
    return 'Данные не найдены.';
  }

  return 'Сервер вернул ошибку. Попробуйте ещё раз.';
}
