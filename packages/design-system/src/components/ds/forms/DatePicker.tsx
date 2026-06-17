import * as React from 'react';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

export interface DatePickerProps {
  value?: Date;
  onChange?: (date?: Date) => void;
  placeholder?: string;
  /** date-fns format string. Default: "dd MMM yyyy". */
  displayFormat?: string;
  className?: string;
  disabled?: boolean;
  align?: 'start' | 'center' | 'end';
}

/**
 * DatePicker — single date picker built on shadcn Popover + Calendar.
 * Replaces native `<input type="date">` for consistent cross-browser styling.
 */
export function DatePicker({
  value,
  onChange,
  placeholder = 'Pilih tanggal...',
  displayFormat = 'dd MMM yyyy',
  className,
  disabled,
  align = 'start',
}: DatePickerProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          disabled={disabled}
          className={cn(
            'w-full justify-start text-left font-normal',
            !value && 'text-muted-foreground',
            className,
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {value ? format(value, displayFormat) : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align={align}>
        <Calendar
          mode="single"
          selected={value}
          onSelect={onChange}
          initialFocus
          className={cn('p-3 pointer-events-auto')}
        />
      </PopoverContent>
    </Popover>
  );
}

export default DatePicker;