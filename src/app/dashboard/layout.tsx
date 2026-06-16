import React from 'react';
import { DashboardSidebar } from '@/components/layout/DashboardSidebar';
import { AuthWrapper } from '@/providers/AuthProvider';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex">
      <AuthWrapper>
        <DashboardSidebar />
        <main className="flex-1 bg-muted/30 min-h-screen overflow-auto">
          <div className="p-4 sm:p-6 lg:p-8 pt-16 lg:pt-8">
            {children}
          </div>
        </main>
      </AuthWrapper>
    </div>
  );
}
