import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Math for Kids — Backend API & Auth',
  description: 'Next.js Route Handlers backend for Math for Kids Game Client',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body style={{ margin: 0, fontFamily: 'system-ui, -apple-system, sans-serif', backgroundColor: '#FFF8EE', color: '#5C3D2E' }}>
        {children}
      </body>
    </html>
  );
}
