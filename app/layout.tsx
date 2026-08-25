import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import './extras.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://pennypilot-expense-tracker.alexie-mello-8341.chatgpt.site'),
  title: 'PennyPilot — Personal Expense Tracker',
  description: 'Track everyday spending, understand your habits, and stay on budget with a private expense tracker.',
  openGraph: {
    title: 'PennyPilot — Personal Expense Tracker',
    description: 'Spend clearly. Live freely.',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'PennyPilot personal expense tracker' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PennyPilot — Personal Expense Tracker',
    description: 'Spend clearly. Live freely.',
    images: ['/og.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
