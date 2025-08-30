import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        className={cn(
          'inline-flex items-center justify-center px-4 py-2 rounded-xl border transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 active:translate-y-px',
          {
            'bg-primary text-primary-contrast border-transparent hover:brightness-110': variant === 'primary',
            'bg-[#111315] text-text border-border hover:bg-muted/80': variant === 'ghost',
            'bg-danger text-white border-transparent hover:brightness-110': variant === 'danger',
            'h-9 text-[13px]': size === 'sm',
            'h-10 text-[14px]': size === 'md',
            'h-11 text-[15px]': size === 'lg',
          },
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';

export { Button };
