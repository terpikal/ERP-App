import * as React from 'react';
import { Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export interface TimePickerProps {
  /** Time in 24-hour "HH:mm" format. */
  value?: string;
  onChange?: (value: string) => void;
  /** Minute step granularity. Default: 5. */
  minuteStep?: number;
  className?: string;
  disabled?: boolean;
  showIcon?: boolean;
}

function pad(n: number) {
  return n.toString().padStart(2, '0');
}

/**
 * TimePicker — hour/minute selects in 24-hour format.
 * Themed via shadcn Select; avoids native `<input type="time">`.
 */
export function TimePicker({
  value,
  onChange,
  minuteStep = 5,
  className,
  disabled,
  showIcon = true,
}: TimePickerProps) {
  const [hh = '', mm = ''] = (value ?? '').split(':');

  const hours = React.useMemo(
    () => Array.from({ length: 24 }, (_, i) => pad(i)),
    [],
  );
  const minutes = React.useMemo(
    () => Array.from({ length: Math.floor(60 / minuteStep) }, (_, i) => pad(i * minuteStep)),
    [minuteStep],
  );

  const update = (nextH: string, nextM: string) => {
    if (!nextH || !nextM) return;
    onChange?.(`${nextH}:${nextM}`);
  };

  return (
    <div className={cn('flex items-center gap-2', className)}>
      {showIcon && <Clock className="h-4 w-4 text-muted-foreground shrink-0" />}
      <Select value={hh} onValueChange={(v) => update(v, mm || '00')} disabled={disabled}>
        <SelectTrigger className="w-[78px]" aria-label="Jam">
          <SelectValue placeholder="HH" />
        </SelectTrigger>
        <SelectContent className="max-h-64">
          {hours.map((h) => (
            <SelectItem key={h} value={h}>{h}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      <span className="text-muted-foreground">:</span>
      <Select value={mm} onValueChange={(v) => update(hh || '00', v)} disabled={disabled}>
        <SelectTrigger className="w-[78px]" aria-label="Menit">
          <SelectValue placeholder="MM" />
        </SelectTrigger>
        <SelectContent className="max-h-64">
          {minutes.map((m) => (
            <SelectItem key={m} value={m}>{m}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export default TimePicker;