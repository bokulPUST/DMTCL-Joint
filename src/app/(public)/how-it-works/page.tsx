import type { Metadata } from 'next';
import { FaqSection } from '../../../components/public/FaqSection.tsx';
import { HowItWorks } from '../../../components/public/HowItWorks.tsx';

export const metadata: Metadata = {
  title: 'How It Works — Hayabasa',
  description:
    'Learn how Hayabasa manages monthly savings, 75% member-voted Qard Hasan interest-free loans, and post-maturity Halal investments.',
  alternates: { canonical: '/how-it-works' },
  openGraph: {
    title: 'How It Works — Hayabasa',
    description:
      'Learn how Hayabasa manages monthly savings, 75% member-voted Qard Hasan interest-free loans, and post-maturity Halal investments.',
    url: '/how-it-works',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How It Works — Hayabasa',
    description:
      'Monthly savings, 75% member-voted Qard Hasan interest-free loans, and Halal investments.',
  },
};

export default function HowItWorksPage() {
  return (
    <div className="space-y-8 sm:space-y-10">
      <HowItWorks embedded={false} />
      <FaqSection embedded={false} />
    </div>
  );
}
