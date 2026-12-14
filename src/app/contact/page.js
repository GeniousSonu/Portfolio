import React from 'react';
import ContactView from './ContactView';

export const metadata = {
  title: 'Contact',
  description:
    'Send a message to SK Sahinur Islam for software engineering projects, backend architecture, server administration, or general inquiries.',
  openGraph: {
    images: [{ url: '/hero/og-solar-node.png', width: 1200, height: 630 }],
    title: 'Contact — SK Sahinur Islam',
    description:
      'Send a message to SK Sahinur Islam for software engineering projects, backend architecture, or general inquiries.',
    url: 'https://www.genioussonu.me/contact',
    siteName: 'SK Sahinur Islam',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact — SK Sahinur Islam',
    description:
      'Send a message to SK Sahinur Islam for software engineering projects or general inquiries.',
    creator: '@GeniousSonu',
  },
  alternates: {
    canonical: 'https://www.genioussonu.me/contact',
  },
};

export default function ContactPage() {
  return <ContactView />;
}
