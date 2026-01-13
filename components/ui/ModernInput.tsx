import React from 'react';
import { cn } from '@/lib/utils/cn';

interface ModernInputProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
}

export function ModernInput({ 
  label, 
  error, 
  helperText, 
  icon, 
  className,
  ...props 
}: ModernInputProps) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {icon && <span className="mr-2">{icon}</span>}
          {label}
        </label>
      )}
      
      <textarea
        className={cn(
          'w-full px-4 py-3 border border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 resize-none',
          error && 'border-red-500 focus:ring-red-500',
          className
        )}
        placeholder={props.placeholder}
        {...props}
      />
      
      {error && (
        <p className="text-red-500 text-sm mt-1">
          {error}
        </p>
      )}
      
      {helperText && (
        <p className="text-gray-500 text-sm mt-1">
          {helperText}
        </p>
      )}
    </div>
  );
}
