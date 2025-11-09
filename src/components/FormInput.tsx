/**
 * FormInput Component
 * 
 * Accessible form input with label, helper text, and inline error messages.
 * 
 * @accessibility
 * - Labels: Properly linked via htmlFor attribute
 * - Error State: Uses aria-invalid and aria-describedby
 * - Helper Text: Associated with input via aria-describedby
 * - Required: Indicated visually and with aria-required
 * - Focus: Clear focus indication
 * 
 * @keyboard
 * - Standard input keyboard behavior
 * - Tab: Navigate to/from input
 * 
 * @example
 * ```tsx
 * <FormInput
 *   id="email"
 *   label="Email Address"
 *   type="email"
 *   value={email}
 *   onChange={(e) => setEmail(e.target.value)}
 *   helperText="We'll never share your email"
 *   required
 * />
 * 
 * <FormInput
 *   id="password"
 *   label="Password"
 *   type="password"
 *   error="Password must be at least 8 characters"
 * />
 * ```
 */

import { cn } from '@/lib/utils';
import { forwardRef, InputHTMLAttributes } from 'react';
import { AlertCircle } from 'lucide-react';

export interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  containerClassName?: string;
}

export const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  ({ 
    id, 
    label, 
    helperText, 
    error, 
    required,
    className,
    containerClassName,
    ...props 
  }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    const helperTextId = `${inputId}-helper`;
    const errorId = `${inputId}-error`;
    
    const describedBy = [];
    if (helperText) describedBy.push(helperTextId);
    if (error) describedBy.push(errorId);

    return (
      <div className={cn('space-y-2', containerClassName)}>
        {label && (
          <label 
            htmlFor={inputId}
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
        
        <input
          ref={ref}
          id={inputId}
          required={required}
          aria-required={required}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={describedBy.length > 0 ? describedBy.join(' ') : undefined}
          className={cn(
            'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm',
            'ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium',
            'placeholder:text-muted-foreground',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
            'disabled:cursor-not-allowed disabled:opacity-50',
            'transition-colors',
            error && 'border-destructive focus-visible:ring-destructive',
            className
          )}
          {...props}
        />
        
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

FormInput.displayName = 'FormInput';
