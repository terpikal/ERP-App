import * as React from 'react';
import { cn } from '@/lib/utils';
import { Textarea } from '@/components/ui/textarea';
import { FormField, type FormFieldProps } from './FormField';

export interface TextareaFieldProps
  extends Omit<FormFieldProps, 'children' | 'htmlFor' | 'action'>,
    Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'children'> {
  /** Max characters — shows a live counter when provided. */
  maxLength?: number;
  /** Override the textarea id (auto-generated otherwise). */
  id?: string;
  textareaClassName?: string;
}

/**
 * TextareaField — labelled textarea with optional live character counter
 * and error helper.
 */
export const TextareaField = React.forwardRef<HTMLTextAreaElement, TextareaFieldProps>(
  function TextareaField(
    {
      label,
      required,
      hint,
      error,
      state,
      message,
      className,
      textareaClassName,
      maxLength,
      value,
      defaultValue,
      id,
      ...rest
    },
    ref,
  ) {
    const autoId = React.useId();
    const controlId = id ?? autoId;
    const [internal, setInternal] = React.useState(
      typeof defaultValue === 'string' ? defaultValue : '',
    );
    const current = (value ?? internal) as string;
    const count = typeof current === 'string' ? current.length : 0;

    return (
      <FormField
        label={label}
        required={required}
        hint={hint}
        error={error}
        state={state}
        message={message}
        className={className}
        htmlFor={controlId}
        action={
          maxLength ? (
            <span
              className={cn(
                count > maxLength && 'text-destructive font-medium',
              )}
            >
              {count}/{maxLength}
            </span>
          ) : undefined
        }
      >
        <Textarea
          ref={ref}
          id={controlId}
          value={value}
          defaultValue={defaultValue}
          onChange={(e) => {
            if (value === undefined) setInternal(e.target.value);
            rest.onChange?.(e);
          }}
          aria-invalid={!!error}
          className={cn(error && 'border-destructive', textareaClassName)}
          {...rest}
        />
      </FormField>
    );
  },
);

export default TextareaField;