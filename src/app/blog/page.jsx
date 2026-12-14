import React from 'react';
import { client } from '@/sanity/client';
import { POSTS_QUERY } from '@/sanity/queries';
import BlogListClient from './BlogListClient';
import styles from './blog.module.css';

export const revalidate = 30; // ISR cache revalidation every 30 seconds

export const metadata = {
  title: 'Engineering Blog & Articles',
  description:
    'Deep dives on backend architecture, system design, DevOps, Node.js, Next.js, and IoT innovations by SK Sahinur Islam (Genious Sonu).',
  alternates: {
    canonical: 'https://www.genioussonu.me/blog',
  },
  openGraph: {
    title: 'Engineering Blog & Articles — SK Sahinur Islam (Genious Sonu)',
    description:
      'Deep dives on backend architecture, system design, DevOps, Node.js, Next.js, and IoT innovations by SK Sahinur Islam (Genious Sonu).',
    url: 'https://www.genioussonu.me/blog',
    siteName: 'SK Sahinur Islam (Genious Sonu) Portfolio',
    images: [
      {
        url: '/hero/og-solar-node.png',
        width: 1200,
        height: 630,
        alt: 'Engineering Insights by SK Sahinur Islam (Genious Sonu)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Engineering Blog & Articles — SK Sahinur Islam (Genious Sonu)',
    description: 'Deep dives on backend architecture, system design, DevOps, and IoT innovations.',
    creator: '@GeniousSonu',
    images: ['/hero/og-solar-node.png'],
  },
};

export default async function BlogPage() {
  let posts = [];
  try {
    posts = await client.fetch(POSTS_QUERY);
  } catch (error) {
    console.error('Error fetching Sanity blog posts:', error);
  }

  return (
    <main className={styles.blogPage} data-route="/blog">
      {/* Ambient background glow */}
      <div className={styles.ambientGlow} />

      <div className={styles.container}>
        {/* Header Section */}
        <header className={styles.header}>
          <div className={styles.badge}>
            <span>✦</span>
            <span>Articles & Technical Notes</span>
          </div>
          <h1 className={styles.title}>Engineering Insights</h1>
          <p className={styles.subtitle}>
            Thoughts on backend systems, full-stack architecture, DevOps automation, IoT protocols,
            and developer experience.
          </p>
        </header>

        {/* Dynamic Blog Filter & Listing */}
        <BlogListClient initialPosts={posts || []} />
      </div>
    </main>
  );
}
