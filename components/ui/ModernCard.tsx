import React from 'react';
import { cn } from '@/lib/utils/cn';

interface ModernCardProps {
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function ModernCard({ 
  title, 
  subtitle, 
  actions, 
  children, 
  className,
  hover = true 
}: ModernCardProps) {
  return (
    <div
      className={cn(
        'bg-white rounded-xl shadow-lg border border-gray-200 p-6 transition-all duration-300',
        hover && 'hover:shadow-xl hover:scale-105',
        className
      )}
    >
      {title && (
        <div className="mb-4">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            {title}
          </h3>
          {subtitle && (
            <p className="text-gray-600 text-sm">
              {subtitle}
            </p>
          )}
        </div>
      )}
      
      <div className="space-y-4">
        {children}
      </div>
      
      {actions && (
        <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
          {actions}
        </div>
      )}
    </div>
  );
}
