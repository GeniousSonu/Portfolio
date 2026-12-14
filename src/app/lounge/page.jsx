import React from 'react';
import LoungeLanding from './LoungeLanding';

export const metadata = {
  title: 'The Lounge · Real-time Virtual Hangout',
  description:
    'A synchronized virtual hangout space featuring peer-to-peer screen sharing, synchronized YouTube listening sessions, and real-time spatial orbs.',
  openGraph: {
    images: [{ url: '/hero/og-solar-node.png', width: 1200, height: 630 }],
    title: 'The Lounge · Real-time Virtual Hangout',
    description:
      'A synchronized virtual hangout space featuring peer-to-peer screen sharing, synchronized YouTube listening sessions, and real-time spatial orbs.',
    url: 'https://www.genioussonu.me/lounge',
    siteName: 'SK Sahinur Islam (Genious Sonu)',
    locale: 'en_US',
    type: 'website',
  },
  alternates: {
    canonical: 'https://www.genioussonu.me/lounge',
  },
};

export default function LoungePage() {
  return <LoungeLanding />;
}
