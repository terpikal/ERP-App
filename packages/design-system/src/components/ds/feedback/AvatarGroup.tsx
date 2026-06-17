import * as React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

type AvatarGroupSize = 'xs' | 'sm' | 'md' | 'lg';

export interface AvatarGroupItem {
  /** Display name — used for fallback initials and `alt`. */
  name: string;
  /** Optional image src. */
  src?: string;
}

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  items: AvatarGroupItem[];
  /** Maximum visible avatars; rest collapse into a "+N" badge. Defaults to 4. */
  max?: number;
  /** Size preset. Defaults to 'md'. */
  size?: AvatarGroupSize;
}

const sizeMap: Record<AvatarGroupSize, { box: string; ring: string; text: string }> = {
  xs: { box: 'h-6 w-6', ring: '-ml-2 ring-2', text: 'text-[9px]' },
  sm: { box: 'h-7 w-7', ring: '-ml-2 ring-2', text: 'text-[10px]' },
  md: { box: 'h-9 w-9', ring: '-ml-2.5 ring-2', text: 'text-[11px]' },
  lg: { box: 'h-11 w-11', ring: '-ml-3 ring-2', text: 'text-xs' },
};

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');
}

/**
 * AvatarGroup — overlapping avatar stack with an automatic "+N" overflow badge.
 */
export function AvatarGroup({ items, max = 4, size = 'md', className, ...props }: AvatarGroupProps) {
  const sz = sizeMap[size];
  const visible = items.slice(0, max);
  const overflow = items.length - visible.length;

  return (
    <div className={cn('flex items-center', className)} {...props}>
      {visible.map((it, i) => (
        <Avatar
          key={`${it.name}-${i}`}
          className={cn(sz.box, 'ring-background', i > 0 && sz.ring)}
          title={it.name}
        >
          {it.src && <AvatarImage src={it.src} alt={it.name} />}
          <AvatarFallback className={cn('bg-primary/15 text-primary font-bold', sz.text)}>
            {initials(it.name)}
          </AvatarFallback>
        </Avatar>
      ))}
      {overflow > 0 && (
        <div
          className={cn(
            sz.box,
            sz.ring,
            sz.text,
            'ring-background rounded-full bg-muted text-muted-foreground font-bold flex items-center justify-center',
          )}
          title={`${overflow} lainnya`}
        >
          +{overflow}
        </div>
      )}
    </div>
  );
}

export default AvatarGroup;