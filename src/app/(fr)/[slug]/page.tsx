import type { Metadata } from 'next';
import { ogUrl } from '@/lib/social';
import { notFound } from 'next/navigation';
import HostingLanding from '@/components/HostingLanding';
import { getHostingPage, getHostingPages } from '@/lib/hosting-pages';

const baseUrl = 'https://consolex1.com';

export const dynamicParams = false;

export function generateStaticParams() {
  return getHostingPages('fr').map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getHostingPage('fr', slug);
  if (!page) return {};
  const canonicalPage = getHostingPage('fr', page.canonicalSlug ?? page.slug);
  if (!canonicalPage) return {};

  const englishSlugs: Record<string, string> = {
    'hebergement-gratuit': 'free-hosting',
    'hebergement-gratuit-sans-carte-bancaire': 'free-hosting-without-credit-card',
  };
  const englishPage = getHostingPage('en', englishSlugs[canonicalPage.slug]);
  if (!englishPage) return {};

  const canonical = `${baseUrl}/${canonicalPage.slug}`;
  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical,
      languages: {
        fr: canonical,
        en: `${baseUrl}/en/${englishPage.slug}`,
        'x-default': `${baseUrl}/en/${englishPage.slug}`,
      },
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url: canonical,
      siteName: 'consolex1',
      type: 'website',
      locale: 'fr_FR',
      images: [{ url: ogUrl(`/${page.slug}`), width: 1200, height: 630, alt: page.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: [ogUrl(`/${page.slug}`)],
    },
    robots: { index: true, follow: true },
  };
}

export default async function FrenchHostingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const content = getHostingPage('fr', slug);
  if (!content) notFound();
  return <HostingLanding content={content} locale="fr" />;
}