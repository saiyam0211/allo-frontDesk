'use client';

import { Card } from '@/components/ui/card';

export default function AboutPage() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-h1 font-semibold text-text">About this Website</h1>

      <Card className="p-5">
        <h2 className="text-h2 font-medium text-text mb-2">Purpose</h2>
        <p className="text-text-muted text-[14px] leading-6">
          This Front Desk system helps clinic staff manage patient queues and doctor appointments efficiently.
          It centralizes daily tasks like walk-in intake, appointment booking, rescheduling/cancelation, and live status tracking.
        </p>
      </Card>

      <Card className="p-5">
        <h2 className="text-h2 font-medium text-text mb-2">Tech Stack</h2>
        <ul className="list-disc pl-6 text-text text-[14px] space-y-1">
          <li>Frontend: Next.js (App Router), React, TypeScript, Tailwind CSS</li>
          <li>State & Persistence: LocalStorage via a custom StorageService</li>
          <li>Auth: Lightweight AuthService with persistent local tokens</li>
          <li>Tooling: ESLint, Prettier, pnpm</li>
          <li>Design: Custom tokens (dark theme), reusable UI components</li>
        </ul>
      </Card>

      <Card className="p-5">
        <h2 className="text-h2 font-medium text-text mb-2">Data Storage – Current and Future</h2>
        <p className="text-text-muted text-[14px] leading-6 mb-2">
          For this phase, data is stored in the browser using LocalStorage to meet the time constraints of the task quickly and reliably.
          The app is architected so it can be switched to a real database with minimal changes.
        </p>
        <p className="text-text-muted text-[14px] leading-6">
          Next phases can integrate a proper backend with MySQL (or Postgres/Supabase) and JWT auth.
          The codebase includes clear boundaries (AuthService, StorageService) to replace with API calls and a database layer.
        </p>
      </Card>

      <Card className="p-5">
        <h2 className="text-h2 font-medium text-text mb-2">Key Features</h2>
        <ul className="list-disc pl-6 text-text text-[14px] space-y-1">
          <li>Queue management with priority and forward-only status transitions</li>
          <li>Appointment booking, rescheduling with conflict checks, and cancellation</li>
          <li>Dynamic doctor availability and time-slot generation</li>
          <li>Available Doctors panel with real-time status and next-available times</li>
          <li>Persistent login for front-desk workflow</li>
        </ul>
      </Card>
    </div>
  );
}


