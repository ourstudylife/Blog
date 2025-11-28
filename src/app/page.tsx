import React from 'react';
import { getArticles } from '@/lib/db';
import HomeContent from '@/components/HomeContent';

export const dynamic = 'force-dynamic'; // Ensure fresh data

export default async function Home() {
  const articles = await getArticles();

  return <HomeContent articles={articles} />;
}
