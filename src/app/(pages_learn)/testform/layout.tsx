// Create layout for testform/page.tsx
import React from 'react';
import HeaderComponent from '@/app/components/headercomponent/HeaderComponent';
import FooterComponent from '@/app/components/footercomponent/FooterComponent';
import { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Test Form Page',
  description: 'This is a test form page for demonstration purposes.',
};
export default function TestFormLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      <HeaderComponent />
      <main className="flex-1 container mx-auto px-4 py-8">
        {children}
      </main>
      <FooterComponent />
    </div>
  );
}
