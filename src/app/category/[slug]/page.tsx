import React from 'react';
import { getArticlesByCategory } from '@/lib/db';
import CategoryContent from '@/components/CategoryContent';
import { categories } from '@/data/mockData';

export const dynamic = 'force-dynamic';

interface PageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    // Generate params for all known categories
    return categories.map((cat) => ({
        slug: cat.toLowerCase()
            .replace(/ğ/g, 'g')
            .replace(/ü/g, 'u')
            .replace(/ş/g, 's')
            .replace(/ı/g, 'i')
            .replace(/ö/g, 'o')
            .replace(/ç/g, 'c'),
    }));
}

export default async function CategoryPage({ params }: PageProps) {
    const { slug } = await params;
    const articles = await getArticlesByCategory(slug);

    return <CategoryContent articles={articles} slug={slug} />;
}
