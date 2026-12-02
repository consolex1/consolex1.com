import type { Metadata } from 'next';
import { ogUrl } from '@/lib/social';
import { notFound } from 'next/navigation';
import HostingLanding from '@/components/HostingLanding';
import { getHostingPage, getHostingPages } from '@/lib/hosting-pages';

const baseUrl = 'https://consolex1.com';

export const dynamicParams = false;

export function generateStaticParams() {
  return getHostingPages('en').map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getHostingPage('en', slug);
  if (!page) return {};
  const canonicalPage = getHostingPage('en', page.canonicalSlug ?? page.slug);
  if (!canonicalPage) return {};

  const frenchPage = getHostingPages('fr').find((entry) => {
    const pairs: Record<string, string> = {
      'free-hosting': 'hebergement-gratuit',
      'free-hosting-without-credit-card': 'hebergement-gratuit-sans-carte-bancaire',
    };
    return entry.slug === pairs[canonicalPage.slug];
  });
  if (!frenchPage) return {};

  const canonical = `${baseUrl}/en/${canonicalPage.slug}`;
  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical,
      languages: {
        en: canonical,
        fr: `${baseUrl}/${frenchPage.slug}`,
        'x-default': canonical,
      },
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url: canonical,
      siteName: 'consolex1',
      type: 'website',
      locale: 'en_US',
      images: [{ url: ogUrl(`/en/${page.slug}`), width: 1200, height: 630, alt: page.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: [ogUrl(`/en/${page.slug}`)],
    },
    robots: { index: true, follow: true },
  };
}

export default async function EnglishHostingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const content = getHostingPage('en', slug);
  if (!content) notFound();
  return <HostingLanding content={content} locale="en" />;
}