import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { format, parseISO } from 'date-fns';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date, formatStr: string = 'MMM dd, yyyy') {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, formatStr);
}

export function formatTime(date: string | Date, formatStr: string = 'HH:mm') {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, formatStr);
}

export function formatDateTime(date: string | Date) {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'MMM dd, yyyy HH:mm');
}

export function getStatusColor(status: string) {
  switch (status) {
    case 'WAITING':
      return 'warning';
    case 'WITH_DOCTOR':
      return 'primary';
    case 'COMPLETED':
      return 'success';
    case 'BOOKED':
      return 'primary';
    case 'CANCELED':
      return 'danger';
    default:
      return 'text-muted';
  }
}
