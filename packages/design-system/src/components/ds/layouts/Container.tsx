import * as React from 'react';
import { cn } from '@/lib/utils';

type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Max-width breakpoint. Defaults to 'xl'. */
  size?: ContainerSize;
  /** Center the container horizontally. Defaults to true. */
  centered?: boolean;
  /** Padding style. Defaults to 'standard'. */
  padding?: 'none' | 'compact' | 'standard' | 'generous';
  /** Fluid width (no max-width). Same as size="full". */
  fluid?: boolean;
}

const sizeClasses: Record<ContainerSize, string> = {
  sm: 'max-w-screen-sm',
  md: 'max-w-screen-md',
  lg: 'max-w-screen-lg',
  xl: 'max-w-screen-xl',
  '2xl': 'max-w-screen-2xl',
  full: 'max-w-full',
};

const paddingClasses = {
  none: '',
  compact: 'px-3 sm:px-4',
  standard: 'px-4 sm:px-6 lg:px-8',
  generous: 'px-6 sm:px-8 lg:px-12',
};

/**
 * Container — responsive max-width wrapper with standard padding tokens.
 *
 * Usage:
 *   <Container>
 *     <p>Content goes here</p>
 *   </Container>
 *
 *   <Container size="lg" padding="compact" className="bg-card rounded-xl">
 *     <p>Compact padded card</p>
 *   </Container>
 */
export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  (
    {
      children,
      className,
      size = 'xl',
      centered = true,
      padding = 'standard',
      fluid = false,
      ...props
    },
    ref
  ) => {
    const effectiveSize = fluid ? 'full' : size;

    return (
      <div
        ref={ref}
        className={cn(
          'w-full',
          sizeClasses[effectiveSize],
          paddingClasses[padding],
          centered && 'mx-auto',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Container.displayName = 'Container';

export default Container;
