'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { authService } from '@/lib/auth';

const navigation = [
  { name: 'Dashboard', href: '/' },
  { name: 'Queue', href: '/queue' },
  { name: 'Appointments', href: '/appointments' },
  { name: 'Doctors', href: '/doctors' },
  { name: 'Patients', href: '/patients' },
  { name: 'About', href: '/about' },
];

export function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null); // null = loading

  useEffect(() => {
    // Check authentication status
    const checkAuth = () => {
      const authenticated = authService.isAuthenticated();
      setIsAuthenticated(authenticated);
      
      // If not authenticated and not on login page, redirect
      if (!authenticated && pathname !== '/login') {
        router.push('/login');
      }
    };

    checkAuth();
  }, [pathname, router]);

  const handleLogout = () => {
    authService.logout();
    setIsAuthenticated(false);
    router.push('/login');
  };

  // Show loading state while checking authentication
  if (isAuthenticated === null) {
    return null;
  }

  // Don't show navigation on login page
  if (pathname === '/login') {
    return null;
  }

  // Don't show navigation if not authenticated
  if (!isAuthenticated) {
    return null;
  }

  return (
    <nav className="sticky top-0 z-[110] backdrop-blur-md bg-[#0B0B0B]/70 border-b border-border/60 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center gap-6">
            <div className="flex-shrink-0 flex items-center">
              <div className="h-8 w-8 rounded-xl bg-primary/20 border border-primary/30 mr-2" />
              <h1 className="text-h2 font-semibold text-text">Front Desk</h1>
            </div>
            <div className="hidden sm:flex items-center gap-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'inline-flex items-center rounded-lg px-3 py-2 text-sm transition-colors',
                    pathname === item.href
                      ? 'bg-primary/15 text-primary border border-primary/20'
                      : 'text-text-muted hover:text-text hover:bg-muted/60 border border-transparent'
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 text-text-muted text-small">
              <span className="h-2 w-2 rounded-full bg-success"></span>
              <span>Online</span>
            </div>
            <button
              onClick={handleLogout}
              className="text-text-muted hover:text-text rounded-lg px-3 py-2 border border-transparent hover:border-border transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
