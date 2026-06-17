import * as React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { FormField, type FormFieldProps } from './FormField';

export interface SelectFieldOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectFieldProps
  extends Omit<FormFieldProps, 'children' | 'htmlFor'> {
  /** Options to render inside the dropdown. */
  options: SelectFieldOption[];
  /** Controlled value. */
  value?: string;
  /** Change handler — receives the new value. */
  onChange?: (value: string) => void;
  /** Placeholder shown when nothing is selected. */
  placeholder?: string;
  /** Defaults to a generated id used to wire the label. */
  id?: string;
  /** Disables the trigger. */
  disabled?: boolean;
  /** Optional class for the trigger. */
  triggerClassName?: string;
}

/**
 * SelectField — labelled, error-aware wrapper around shadcn `Select`.
 */
export function SelectField({
  options,
  value,
  onChange,
  placeholder = 'Pilih...',
  id,
  disabled,
  triggerClassName,
  error,
  ...field
}: SelectFieldProps) {
  const autoId = React.useId();
  const controlId = id ?? autoId;

  return (
    <FormField {...field} error={error} htmlFor={controlId}>
      <Select value={value} onValueChange={onChange} disabled={disabled}>
        <SelectTrigger
          id={controlId}
          className={triggerClassName}
          aria-invalid={!!error}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o.value} value={o.value} disabled={o.disabled}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FormField>
  );
}

export default SelectField;