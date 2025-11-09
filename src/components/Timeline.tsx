/**
 * Timeline Component
 * 
 * Displays events in chronological order with semantic time information.
 * Perfect for showing patient encounter history, medical events, or activity logs.
 * 
 * @accessibility
 * - Semantic HTML: Uses <time> elements with datetime attribute
 * - Screen Reader: Announces who performed action and when
 * - Keyboard: Expandable items support Enter/Space keys
 * - ARIA: Uses appropriate roles and labels
 * 
 * @keyboard
 * - Tab: Navigate between timeline items
 * - Enter/Space: Expand/collapse item details
 * 
 * @example
 * ```tsx
 * <Timeline>
 *   <TimelineItem
 *     title="Consultation completed"
 *     description="Annual checkup with vital signs"
 *     actor="Dr. Sarah Williams"
 *     timestamp="2024-11-09T10:30:00Z"
 *     variant="success"
 *   />
 *   <TimelineItem
 *     title="Lab test requested"
 *     description="Complete Blood Count (CBC)"
 *     actor="Dr. Sarah Williams"
 *     timestamp="2024-11-09T10:15:00Z"
 *   />
 * </Timeline>
 * ```
 */

import { cn } from '@/lib/utils';
import { ReactNode, useState } from 'react';
import { format } from 'date-fns';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface TimelineProps {
  children: ReactNode;
  className?: string;
}

export function Timeline({ children, className }: TimelineProps) {
  return (
    <div 
      className={cn('relative space-y-4', className)}
      role="list"
      aria-label="Timeline of events"
    >
      {/* Vertical line */}
      <div 
        className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" 
        aria-hidden="true"
      />
      {children}
    </div>
  );
}

interface TimelineItemProps {
  title: string;
  description?: string;
  actor?: string;
  timestamp: string;
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error';
  icon?: ReactNode;
  expandable?: boolean;
  children?: ReactNode;
  className?: string;
}

export function TimelineItem({
  title,
  description,
  actor,
  timestamp,
  variant = 'default',
  icon,
  expandable = false,
  children,
  className,
}: TimelineItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const variantClasses = {
    default: 'bg-muted text-muted-foreground',
    primary: 'bg-primary text-primary-foreground',
    secondary: 'bg-secondary text-secondary-foreground',
    success: 'bg-success text-success-foreground',
    warning: 'bg-warning text-warning-foreground',
    error: 'bg-destructive text-destructive-foreground',
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (expandable && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      setIsExpanded(!isExpanded);
    }
  };

  const formattedTime = format(new Date(timestamp), 'PPp');
  const ariaLabel = `${title}${actor ? ` by ${actor}` : ''} on ${formattedTime}${description ? `. ${description}` : ''}`;

  return (
    <div
      className={cn('relative flex gap-4', className)}
      role="listitem"
      aria-label={ariaLabel}
    >
      {/* Icon/Dot */}
      <div
        className={cn(
          'relative z-10 flex h-8 w-8 items-center justify-center rounded-full flex-shrink-0',
          variantClasses[variant]
        )}
        aria-hidden="true"
      >
        {icon || <div className="h-2 w-2 rounded-full bg-current" />}
      </div>

      {/* Content */}
      <div className="flex-1 pb-8">
        <div
          className={cn(
            'rounded-lg border bg-card p-4',
            expandable && 'cursor-pointer hover:shadow-sm transition-shadow'
          )}
          onClick={expandable ? () => setIsExpanded(!isExpanded) : undefined}
          onKeyDown={handleKeyDown}
          tabIndex={expandable ? 0 : undefined}
          role={expandable ? 'button' : undefined}
          aria-expanded={expandable ? isExpanded : undefined}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 space-y-1">
              <div className="flex items-center gap-2">
                <h4 className="font-semibold">{title}</h4>
                {expandable && (
                  <span className="text-muted-foreground" aria-hidden="true">
                    {isExpanded ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </span>
                )}
              </div>
              
              {description && (
                <p className="text-sm text-muted-foreground">{description}</p>
              )}
              
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                {actor && (
                  <Badge variant="outline" className="text-xs">
                    {actor}
                  </Badge>
                )}
                <time dateTime={timestamp} className="flex items-center gap-1">
                  {formattedTime}
                </time>
              </div>
            </div>
          </div>

          {/* Expandable content */}
          {expandable && isExpanded && children && (
            <div className="mt-4 pt-4 border-t">
              {children}
            </div>
          )}
        </div>

        {/* Always visible children (non-expandable) */}
        {!expandable && children && (
          <div className="mt-2">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}

Timeline.Item = TimelineItem;
