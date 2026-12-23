import type { FieldErrors, FieldValues, Path } from 'react-hook-form'

export function getFieldError<TFieldValues extends FieldValues>(
  errors: FieldErrors<TFieldValues>,
  name: Path<TFieldValues>,
): string | undefined {
  const error = errors[name]
  if (!error) {
    return undefined
  }

  if (typeof error.message === 'string' && error.message.length > 0) {
    return error.message
  }

  return undefined
}
