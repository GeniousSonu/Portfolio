import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Developer Tools',
  description:
    'Free in-browser developer utilities: JWT decoder, cron expression explainer, Base64, hashing, and JSON formatting. Nothing leaves your browser.',
  path: '/tools',
});

export default function ToolsLayout({ children }) {
  return children;
}
