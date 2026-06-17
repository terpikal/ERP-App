import { ReactNode } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export interface StandardDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  /** Tailwind max-w-* class. Default "max-w-md". */
  maxWidth?: string;
}

/**
 * StandardDialog — consistent form modal with gradient header,
 * scroll-safe body, and right-aligned footer actions.
 */
export function StandardDialog({
  open,
  onOpenChange,
  title,
  icon,
  children,
  footer,
  maxWidth = 'max-w-md',
}: StandardDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={`${maxWidth} p-0 gap-0 overflow-hidden`}>
        <div className="px-6 py-4 border-b bg-gradient-to-r from-primary/5 to-transparent flex items-center gap-3">
          {icon && (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
              {icon}
            </div>
          )}
          <DialogHeader className="space-y-0">
            <DialogTitle className="text-base font-bold">{title}</DialogTitle>
          </DialogHeader>
        </div>
        <div className="px-6 py-5 space-y-4">{children}</div>
        {footer && (
          <div className="px-6 py-4 border-t bg-muted/30 flex items-center justify-end gap-2">{footer}</div>
        )}
      </DialogContent>
    </Dialog>
  );
}