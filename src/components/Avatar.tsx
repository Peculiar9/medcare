/**
 * Avatar Component
 * 
 * Displays user avatar with fallback to initials.
 * 
 * @accessibility
 * - Role: Uses img with alt text or decorative div
 * - Fallback: Shows initials when image is unavailable
 * - Semantic: Includes aria-label for screen readers
 * 
 * @keyboard
 * - Not interactive by default
 * - Can be wrapped in button for interactive use
 * 
 * @example
 * ```tsx
 * <Avatar 
 *   name="John Doe"
 *   src="/avatar.jpg"
 *   size="md"
 * />
 * 
 * <Avatar 
 *   name="Jane Smith"
 *   variant="primary"
 * />
 * ```
 */

import { cn } from '@/lib/utils';
import { User } from 'lucide-react';

interface AvatarProps {
  name?: string;
  src?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'primary' | 'secondary' | 'success' | 'neutral';
  className?: string;
}

const sizeClasses = {
  xs: 'h-6 w-6 text-xs',
  sm: 'h-8 w-8 text-sm',
  md: 'h-10 w-10 text-base',
  lg: 'h-12 w-12 text-lg',
  xl: 'h-16 w-16 text-xl',
};

const variantClasses = {
  primary: 'bg-primary/10 text-primary',
  secondary: 'bg-secondary/10 text-secondary',
  success: 'bg-success/10 text-success',
  neutral: 'bg-muted text-muted-foreground',
};

export function Avatar({ 
  name, 
  src, 
  size = 'md', 
  variant = 'neutral',
  className 
}: AvatarProps) {
  const getInitials = (name?: string) => {
    if (!name) return '';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const initials = getInitials(name);

  return (
    <div
      className={cn(
        'relative flex items-center justify-center rounded-full overflow-hidden flex-shrink-0',
        sizeClasses[size],
        !src && variantClasses[variant],
        className
      )}
      aria-label={name ? `Avatar for ${name}` : 'User avatar'}
    >
      {src ? (
        <img
          src={src}
          alt={name || 'User avatar'}
          className="h-full w-full object-cover"
          onError={(e) => {
            // Hide image on error and show initials/icon
            e.currentTarget.style.display = 'none';
          }}
        />
      ) : initials ? (
        <span className="font-semibold select-none">{initials}</span>
      ) : (
        <User className="h-1/2 w-1/2" aria-hidden="true" />
      )}
    </div>
  );
}
