import * as React from 'react';
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';
import { FormHelper, type FormHelperState } from './FormHelper';

export interface FormFieldProps {
  /** Field label shown above the input. */
  label?: React.ReactNode;
  /** Marks the field with a red asterisk. */
  required?: boolean;
  /** Plain hint text shown under the input. Suppressed when `error` is set. */
  hint?: React.ReactNode;
  /** Validation message — when present, shown in error state. */
  error?: string;
  /** Override helper state (success/warning) when no error is set. */
  state?: FormHelperState;
  /** Helper message paired with `state`. */
  message?: string;
  /** id of the underlying control — used for `htmlFor`. */
  htmlFor?: string;
  /** Optional right-aligned slot in the label row (e.g. counter, link). */
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

/**
 * FormField — wraps any input with a label, optional required mark,
 * right-side action slot, and an error/hint helper underneath.
 */
export function FormField({
  label,
  required,
  hint,
  error,
  state,
  message,
  htmlFor,
  action,
  className,
  children,
}: FormFieldProps) {
  return (
    <div className={cn('space-y-1.5', className)}>
      {(label || action) && (
        <div className="flex items-center justify-between gap-2">
          {label && (
            <Label htmlFor={htmlFor} className="text-sm">
              {label}
              {required && <span className="text-destructive ml-0.5">*</span>}
            </Label>
          )}
          {action && <div className="text-xs text-muted-foreground">{action}</div>}
        </div>
      )}
      {children}
      {error ? (
        <FormHelper state="error" message={error} />
      ) : state && message ? (
        <FormHelper state={state} message={message} />
      ) : hint ? (
        <p className="text-xs text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}

export default FormField;