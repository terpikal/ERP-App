import { ReactNode } from 'react';
import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog';
import { AlertDialog, AlertDialogOverlay, AlertDialogPortal } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Trash2, Info, type LucideIcon } from 'lucide-react';

export type ConfirmVariant = 'danger' | 'warning' | 'info';

const variantConfig: Record<
  ConfirmVariant,
  { icon: LucideIcon; iconBg: string; iconColor: string; buttonClass: string }
> = {
  danger: {
    icon: Trash2,
    iconBg: 'bg-destructive/10',
    iconColor: 'text-destructive',
    buttonClass: 'bg-destructive hover:bg-destructive/90 text-destructive-foreground',
  },
  warning: {
    icon: AlertTriangle,
    iconBg: 'bg-amber-500/10',
    iconColor: 'text-amber-500',
    buttonClass: 'bg-amber-500 hover:bg-amber-600 text-white',
  },
  info: {
    icon: Info,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    buttonClass: 'bg-primary hover:bg-primary/90 text-primary-foreground',
  },
};

export interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: ConfirmVariant;
  icon?: ReactNode;
  onConfirm: () => void;
  loading?: boolean;
}

/** ConfirmDialog — centered confirmation modal with danger/warning/info variants. */
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = 'Konfirmasi',
  cancelLabel = 'Batal',
  variant = 'danger',
  icon,
  onConfirm,
  loading = false,
}: ConfirmDialogProps) {
  const config = variantConfig[variant];
  const IconComp = config.icon;

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogPortal>
        <AlertDialogOverlay className="bg-black/[0.11] backdrop-blur-[2px]" />
        <AlertDialogPrimitive.Content className="fixed left-[50%] top-[50%] z-50 grid w-full max-w-sm translate-x-[-50%] translate-y-[-50%] border bg-background shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 p-0 gap-0 overflow-hidden sm:rounded-2xl">
          <div className="flex flex-col items-center text-center px-6 pt-8 pb-5">
            <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${config.iconBg} mb-4`}>
              {icon ?? <IconComp className={`h-7 w-7 ${config.iconColor}`} />}
            </div>
            <h3 className="text-base font-bold mb-1.5">{title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
          </div>
          <div className="px-6 pb-6 flex flex-col gap-2.5">
            <Button
              onClick={() => {
                onConfirm();
                if (!loading) onOpenChange(false);
              }}
              disabled={loading}
              className={`w-full h-11 rounded-xl font-bold shadow-lg ${config.buttonClass}`}
            >
              {loading ? 'Memproses...' : confirmLabel}
            </Button>
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={loading}
              className="w-full h-11 rounded-xl font-medium"
            >
              {cancelLabel}
            </Button>
          </div>
        </AlertDialogPrimitive.Content>
      </AlertDialogPortal>
    </AlertDialog>
  );
}