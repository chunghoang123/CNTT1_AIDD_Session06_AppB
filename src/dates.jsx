import {useState} from 'react';

const pad = (n) => String(n).padStart(2, '0');

export const todayIso = () => {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export const formatDate = (iso) => {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
};

const parseDate = (text) => {
  const match = text.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!match) return null;
  const [, d, m, y] = match.map(Number);
  const date = new Date(y, m - 1, d);
  if (date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) return null;
  return `${y}-${pad(m)}-${pad(d)}`;
};

// Ô nhập ngày hiển thị dd/mm/yyyy; giá trị trả ra là YYYY-MM-DD.
export function DateInput({value, onChange, label = 'Ngày', box = false}) {
  const [text, setText] = useState(formatDate(value));
  const [lastValue, setLastValue] = useState(value);
  if (value !== lastValue) {
    setLastValue(value);
    setText(formatDate(value));
  }
  const invalid = parseDate(text) === null;
  return (
    <label className={box ? 'date-field date-box' : 'date-field'}>
      <span>{label}:</span>{' '}
      <input
        type="text"
        inputMode="numeric"
        placeholder="dd/mm/yyyy"
        value={text}
        aria-invalid={invalid}
        onChange={(event) => {
          setText(event.target.value);
          const iso = parseDate(event.target.value);
          if (iso) {
            setLastValue(iso);
            onChange(iso);
          }
        }}
      />
    </label>
  );
}
