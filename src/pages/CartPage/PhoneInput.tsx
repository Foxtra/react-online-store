import type { ChangeEvent, ClipboardEvent } from 'react';
import { formatPhone, normalizePhone, PHONE_FORMAT } from '../../utils/phone';

interface PhoneInputProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
}

/** Позиция в отформатированной строке сразу после digitCount-й цифры. */
function getCaretPosition(formatted: string, digitCount: number): number {
  let position = 0;

  for (let seen = 0; seen < digitCount && position < formatted.length; position += 1) {
    if (/\d/.test(formatted[position])) {
      seen += 1;
    }
  }

  return position;
}

export function PhoneInput({ id, value, onChange }: PhoneInputProps) {
  const hintId = `${id}-hint`;

  const handleChange = ({ target }: ChangeEvent<HTMLInputElement>) => {
    const raw = target.value;
    const caret = target.selectionStart ?? raw.length;
    const formatted = formatPhone(raw);
    const nextCaret =
      caret === raw.length
        ? formatted.length
        : getCaretPosition(formatted, raw.slice(0, caret).replace(/\D/g, '').length);

    // Значение ставим сразу, чтобы React не перенёс курсор в конец поля.
    target.value = formatted;
    target.setSelectionRange(nextCaret, nextCaret);
    onChange(formatted);
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    const phone = normalizePhone(event.clipboardData.getData('text'));

    // Полный номер заменяет содержимое поля целиком, фрагмент вставляется как обычно.
    if (phone) {
      event.preventDefault();
      onChange(formatPhone(phone));
    }
  };

  return (
    <>
      <input
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        className="form-control"
        id={id}
        placeholder={PHONE_FORMAT}
        aria-describedby={hintId}
        value={value}
        onChange={handleChange}
        onPaste={handlePaste}
      />
      <small id={hintId} className="form-text text-muted">
        Российский номер, 10 цифр после +7. Например: {PHONE_FORMAT}
      </small>
    </>
  );
}
