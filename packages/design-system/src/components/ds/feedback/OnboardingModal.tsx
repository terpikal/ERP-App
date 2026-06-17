import * as React from 'react';
import type { LucideIcon } from 'lucide-react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export interface OnboardingStep {
  /** Icon shown in the colored chip on top. */
  icon: LucideIcon;
  title: string;
  description: string;
  /** Optional illustration / image URL rendered above the title. */
  image?: string;
  /** Optional Tailwind classes for the icon chip (e.g. "bg-primary/10 text-primary"). */
  iconClassName?: string;
  /** Optional custom content (e.g. form fields) rendered below the description. */
  content?: React.ReactNode;
  /** When false, the Next/Finish button is disabled (use for required form steps). */
  canProceed?: boolean;
}

export interface OnboardingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  steps: OnboardingStep[];
  /** Called when the user finishes the last step. */
  onFinish?: () => void;
  /** Called when the user clicks "Lewati". Hides Skip when omitted. */
  onSkip?: () => void;
  /** Label for the final step button. Default: "Mulai". */
  finishLabel?: string;
  /** Label for the next step button. Default: "Lanjut". */
  nextLabel?: string;
  /** Label for the back button. Default: "Kembali". */
  backLabel?: string;
  /** Label for the skip button. Default: "Lewati". */
  skipLabel?: string;
}

/**
 * OnboardingModal — multi-step onboarding/walk-through dialog with progress dots,
 * Back / Next / Skip controls and a final Finish action.
 */
export function OnboardingModal({
  open,
  onOpenChange,
  steps,
  onFinish,
  onSkip,
  finishLabel = 'Mulai',
  nextLabel = 'Lanjut',
  backLabel = 'Kembali',
  skipLabel = 'Lewati',
}: OnboardingModalProps) {
  const [index, setIndex] = React.useState(0);
  const total = steps.length;
  const step = steps[index];
  const isLast = index === total - 1;
  const isFirst = index === 0;

  // Reset to first step whenever the modal is re-opened.
  React.useEffect(() => {
    if (open) setIndex(0);
  }, [open]);

  if (!step) return null;

  const Icon = step.icon;
  const canProceed = step.canProceed ?? true;

  const handleNext = () => {
    if (isLast) {
      onFinish?.();
      onOpenChange(false);
    } else {
      setIndex((i) => Math.min(i + 1, total - 1));
    }
  };

  const handleBack = () => setIndex((i) => Math.max(i - 1, 0));

  const handleSkip = () => {
    onSkip?.();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden">
        {step.image && (
          <div className="relative h-44 w-full overflow-hidden bg-muted">
            <img src={step.image} alt={step.title} className="h-full w-full object-cover" />
          </div>
        )}

        <div className="px-6 pt-6 pb-5 text-center">
          <div
            className={cn(
              'mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl',
              step.iconClassName ?? 'bg-primary/10 text-primary',
            )}
          >
            <Icon className="h-7 w-7" />
          </div>
          <h2 className="text-lg font-bold tracking-tight">{step.title}</h2>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            {step.description}
          </p>
          {step.content && (
            <div className="mt-5 text-left">{step.content}</div>
          )}
        </div>

        {/* Progress dots */}
        <div className="flex items-center justify-center gap-1.5 pb-5">
          {steps.map((_, i) => (
            <span
              key={i}
              className={cn(
                'h-1.5 rounded-full transition-all',
                i === index ? 'w-6 bg-primary' : 'w-1.5 bg-muted-foreground/30',
              )}
            />
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 border-t bg-muted/30 px-4 py-3">
          {onSkip && !isLast ? (
            <Button variant="ghost" size="sm" onClick={handleSkip}>
              {skipLabel}
            </Button>
          ) : (
            <span />
          )}
          <div className="flex items-center gap-2">
            {!isFirst && (
              <Button variant="outline" size="sm" onClick={handleBack}>
                <ArrowLeft className="h-4 w-4" />
                {backLabel}
              </Button>
            )}
            <Button size="sm" onClick={handleNext} disabled={!canProceed}>
              {isLast ? (
                <>
                  <Check className="h-4 w-4" /> {finishLabel}
                </>
              ) : (
                <>
                  {nextLabel} <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default OnboardingModal;