/**
 * FormSelect Component
 * 
 * Accessible select dropdown with label and error handling.
 * 
 * @accessibility
 * - Labels: Properly linked via htmlFor attribute
 * - Error State: Uses aria-invalid and aria-describedby
 * - Options: Properly structured with semantic HTML
 * - Required: Indicated visually and with aria-required
 * 
 * @keyboard
 * - Standard select keyboard behavior
 * - Arrow keys: Navigate options
 * - Enter/Space: Select option
 * 
 * @example
 * ```tsx
 * <FormSelect
 *   id="role"
 *   label="User Role"
 *   value={role}
 *   onChange={(e) => setRole(e.target.value)}
 *   options={[
 *     { value: 'doctor', label: 'Doctor' },
 *     { value: 'nurse', label: 'Nurse' }
 *   ]}
 *   required
 * />
 * ```
 */

import { cn } from '@/lib/utils';
import { forwardRef, SelectHTMLAttributes } from 'react';
import { AlertCircle } from 'lucide-react';

interface Option {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface FormSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  helperText?: string;
  error?: string;
  options: Option[];
  placeholder?: string;
  containerClassName?: string;
}

export const FormSelect = forwardRef<HTMLSelectElement, FormSelectProps>(
  ({ 
    id, 
    label, 
    helperText, 
    error, 
    required,
    options,
    placeholder = 'Select an option',
    className,
    containerClassName,
    ...props 
  }, ref) => {
    const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;
    const helperTextId = `${selectId}-helper`;
    const errorId = `${selectId}-error`;
    
    const describedBy = [];
    if (helperText) describedBy.push(helperTextId);
    if (error) describedBy.push(errorId);

    return (
      <div className={cn('space-y-2', containerClassName)}>
        {label && (
          <label 
            htmlFor={selectId}
            className="block text-sm font-medium"
          >
            {label}
            {required && (
              <span className="ml-1 text-destructive" aria-label="required">
                *
              </span>
            )}
          </label>
        )}
        
        <select
          ref={ref}
          id={selectId}
          required={required}
          aria-required={required}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={describedBy.length > 0 ? describedBy.join(' ') : undefined}
          className={cn(
            'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm',
            'ring-offset-background',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
            'disabled:cursor-not-allowed disabled:opacity-50',
            'transition-colors',
            error && 'border-destructive focus-visible:ring-destructive',
            className
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option 
              key={option.value} 
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>
        
        {helperText && !error && (
          <p 
            id={helperTextId}
            className="text-xs text-muted-foreground"
          >
            {helperText}
          </p>
        )}
        
        {error && (
          <div 
            id={errorId}
            className="flex items-center gap-1 text-xs text-destructive"
            role="alert"
          >
            <AlertCircle className="h-3 w-3" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}
      </div>
    );
  }
);

FormSelect.displayName = 'FormSelect';
