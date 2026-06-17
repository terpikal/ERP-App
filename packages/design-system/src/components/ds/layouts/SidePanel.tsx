import * as React from 'react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

type SidePanelSide = 'left' | 'right';
type SidePanelWidth = 'sm' | 'md' | 'lg' | 'xl';

export interface SidePanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Icon shown next to the title. */
  icon?: React.ReactNode;
  /** Sticky footer slot (e.g. action buttons). */
  footer?: React.ReactNode;
  side?: SidePanelSide;
  width?: SidePanelWidth;
  children: React.ReactNode;
  className?: string;
}

const widthMap: Record<SidePanelWidth, string> = {
  sm: 'sm:!max-w-sm',
  md: 'sm:!max-w-md',
  lg: 'sm:!max-w-lg',
  xl: 'sm:!max-w-xl',
};

/**
 * SidePanel — themed drawer wrapping shadcn `Sheet` with a sticky header,
 * scrollable body, and optional sticky footer. Use for detail panels,
 * filters, or quick-edit flows that don't need full-screen modals.
 */
export function SidePanel({
  open,
  onOpenChange,
  title,
  description,
  icon,
  footer,
  side = 'right',
  width = 'md',
  className,
  children,
}: SidePanelProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side={side}
        className={cn(
          'p-0 flex flex-col gap-0 !w-full max-w-[100vw]',
          widthMap[width],
          className,
        )}
      >
        {(title || description) && (
          <SheetHeader className="px-5 py-4 border-b bg-background/95 backdrop-blur sticky top-0 z-10 space-y-1 text-left">
            <div className="flex items-center gap-2.5">
              {icon && (
                <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  {icon}
                </div>
              )}
              <div className="flex-1 min-w-0">
                {title && <SheetTitle className="text-base font-extrabold leading-tight">{title}</SheetTitle>}
                {description && (
                  <SheetDescription className="text-xs text-muted-foreground mt-0.5">
                    {description}
                  </SheetDescription>
                )}
              </div>
            </div>
          </SheetHeader>
        )}
        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer && (
          <div className="border-t px-5 py-3 bg-background/95 backdrop-blur flex items-center justify-end gap-2">
            {footer}
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

export default SidePanel;