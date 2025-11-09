/**
 * Container Component
 * 
 * A layout primitive that provides consistent max-width and horizontal padding
 * across different screen sizes.
 * 
 * @accessibility
 * - Semantic HTML: Uses semantic HTML elements when appropriate
 * - Responsive: Adapts to different screen sizes
 * 
 * @example
 * ```tsx
 * <Container>
 *   <h1>Page Content</h1>
 * </Container>
 * 
 * <Container size="sm">
 *   <form>...</form>
 * </Container>
 * ```
 */

import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  className?: string;
  as?: 'div' | 'section' | 'article' | 'main';
}

const sizeClasses = {
  sm: 'max-w-2xl',
  md: 'max-w-4xl',
  lg: 'max-w-6xl',
  xl: 'max-w-7xl',
  full: 'max-w-full',
};

export function Container({ 
  children, 
  size = 'xl', 
  className,
  as: Component = 'div'
}: ContainerProps) {
  return (
    <Component 
      className={cn(
        'mx-auto w-full px-4 sm:px-6 lg:px-8',
        sizeClasses[size],
        className
      )}
    >
      {children}
    </Component>
  );
}
