export function formatPrice(value: number): string {
  return `${value.toLocaleString('ru-RU')} руб.`;
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  return 'Произошла ошибка. Попробуйте ещё раз.';
}
