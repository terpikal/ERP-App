import * as React from 'react';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import type { DateRange } from 'react-day-picker';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

export interface DateRangePickerProps {
  value?: DateRange;
  onChange?: (range?: DateRange) => void;
  placeholder?: string;
  /** date-fns format string for each date. Default: "dd MMM yyyy". */
  displayFormat?: string;
  className?: string;
  disabled?: boolean;
  numberOfMonths?: number;
  align?: 'start' | 'center' | 'end';
}

/**
 * DateRangePicker — pick a from/to date range with a dual-month calendar.
 */
export function DateRangePicker({
  value,
  onChange,
  placeholder = 'Pilih rentang tanggal...',
  displayFormat = 'dd MMM yyyy',
  className,
  disabled,
  numberOfMonths = 2,
  align = 'start',
}: DateRangePickerProps) {
  const label =
    value?.from && value?.to
      ? `${format(value.from, displayFormat)} — ${format(value.to, displayFormat)}`
      : value?.from
      ? `${format(value.from, displayFormat)} — ...`
      : placeholder;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          disabled={disabled}
          className={cn(
            'w-full justify-start text-left font-normal',
            !value?.from && 'text-muted-foreground',
            className,
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {label}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align={align}>
        <Calendar
          mode="range"
          selected={value}
          onSelect={onChange}
          numberOfMonths={numberOfMonths}
          initialFocus
          className={cn('p-3 pointer-events-auto')}
        />
      </PopoverContent>
    </Popover>
  );
}

export default DateRangePicker;