import './globals.css';
import { GAME_TITLE, GAME_DESCRIPTION } from '../../../../packages/shared-types/src/branding';
import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: `${GAME_TITLE} — Backend API & Auth`,
  description: GAME_DESCRIPTION,
  robots: { index: false, follow: false },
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
