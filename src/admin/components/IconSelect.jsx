import { createElement } from 'react';
import { getLucideIcon, ICON_LABELS } from '../../shared/iconMap';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

function IconGlyph({ iconKey }) {
  return createElement(getLucideIcon(iconKey), { className: 'h-4 w-4 text-primary' });
}

export default function IconSelect({
  value,
  onValueChange,
  options,
  placeholder = 'Pilih ikon',
  disabled = false,
}) {
  return (
    <Select value={value} onValueChange={onValueChange} disabled={disabled}>
      <SelectTrigger>
        <SelectValue placeholder={placeholder}>
          {value ? (
            <span className="inline-flex items-center gap-2">
              <IconGlyph iconKey={value} />
              <span>{ICON_LABELS[value] || value}</span>
            </span>
          ) : (
            placeholder
          )}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {options.map((key) => (
          <SelectItem key={key} value={key}>
            <span className="inline-flex items-center gap-2">
              <IconGlyph iconKey={key} />
              <span>{ICON_LABELS[key] || key}</span>
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
