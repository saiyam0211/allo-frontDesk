import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  status?: 'WAITING' | 'WITH_DOCTOR' | 'COMPLETED' | 'BOOKED' | 'CANCELED';
  tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'info';
}

const toneClasses: Record<NonNullable<BadgeProps['tone']>, string> = {
  neutral: 'bg-muted text-text-muted',
  success: 'bg-success/15 text-success',
  warning: 'bg-warning/15 text-warning',
  danger: 'bg-danger/15 text-danger',
  info: 'bg-primary/15 text-primary',
};

const statusClasses: Record<NonNullable<BadgeProps['status']>, string> = {
  WAITING: 'bg-warning/15 text-warning',
  WITH_DOCTOR: 'bg-primary/15 text-primary',
  COMPLETED: 'bg-success/15 text-success',
  BOOKED: 'bg-primary/15 text-primary',
  CANCELED: 'bg-danger/15 text-danger',
};

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, status, tone, children, ...props }, ref) => {
    const colorClasses = status ? statusClasses[status] : tone ? toneClasses[tone] : 'bg-muted text-text-muted';
    return (
      <span
        className={cn(
          'inline-flex items-center rounded-full px-2 py-0.5 text-[12px] font-medium border border-border/50 backdrop-blur-sm',
          colorClasses,
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

export { Badge };
