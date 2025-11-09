/**
 * Stack Component
 * 
 * A layout primitive for vertical or horizontal stacking with consistent spacing.
 * 
 * @accessibility
 * - Flexible: Supports both vertical and horizontal orientations
 * - Responsive: Gap sizes can be responsive
 * 
 * @example
 * ```tsx
 * <Stack spacing={4}>
 *   <Button>Action 1</Button>
 *   <Button>Action 2</Button>
 * </Stack>
 * 
 * <Stack direction="horizontal" spacing={2}>
 *   <Badge>Status 1</Badge>
 *   <Badge>Status 2</Badge>
 * </Stack>
 * ```
 */

import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface StackProps {
  children: ReactNode;
  direction?: 'vertical' | 'horizontal';
  spacing?: number;
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around';
  className?: string;
}

export function Stack({ 
  children, 
  direction = 'vertical',
  spacing = 4,
  align = 'stretch',
  justify = 'start',
  className 
}: StackProps) {
  const alignClasses = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch',
  };

  const justifyClasses = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
    around: 'justify-around',
  };

  return (
    <div 
      className={cn(
        'flex',
        direction === 'vertical' ? 'flex-col' : 'flex-row',
        `gap-${spacing}`,
        alignClasses[align],
        justifyClasses[justify],
        className
      )}
    >
      {children}
    </div>
  );
}
