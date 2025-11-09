/**
 * Grid Component
 * 
 * A responsive grid layout primitive with configurable columns and gaps.
 * 
 * @accessibility
 * - Responsive: Automatically adjusts columns for different screen sizes
 * - Flexible: Supports custom column configurations
 * 
 * @example
 * ```tsx
 * <Grid cols={{ sm: 1, md: 2, lg: 3 }} gap={4}>
 *   <Card>Item 1</Card>
 *   <Card>Item 2</Card>
 *   <Card>Item 3</Card>
 * </Grid>
 * ```
 */

import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface GridProps {
  children: ReactNode;
  cols?: number | {
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  gap?: number;
  className?: string;
}

export function Grid({ children, cols = 1, gap = 6, className }: GridProps) {
  const getColsClass = () => {
    if (typeof cols === 'number') {
      return `grid-cols-${cols}`;
    }
    
    const classes = [];
    if (cols.sm) classes.push(`grid-cols-${cols.sm}`);
    if (cols.md) classes.push(`md:grid-cols-${cols.md}`);
    if (cols.lg) classes.push(`lg:grid-cols-${cols.lg}`);
    if (cols.xl) classes.push(`xl:grid-cols-${cols.xl}`);
    
    return classes.join(' ');
  };

  return (
    <div 
      className={cn(
        'grid',
        getColsClass(),
        `gap-${gap}`,
        className
      )}
    >
      {children}
    </div>
  );
}
