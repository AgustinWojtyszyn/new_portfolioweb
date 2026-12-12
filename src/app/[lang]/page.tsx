import { notFound } from 'next/navigation';
import { Portfolio } from '@/sections/portfolio';
import { isLanguage } from '@/lib/site';

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return <Portfolio lang={lang} />;
}
