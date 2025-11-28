import React from 'react';
import ArticleForm from '@/components/admin/ArticleForm';
import { getArticleById } from '@/lib/db';
import { notFound } from 'next/navigation';

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function EditArticlePage({ params }: PageProps) {
    const { id } = await params;
    const article = await getArticleById(parseInt(id));

    if (!article) {
        notFound();
    }

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Yazıyı Düzenle</h1>
            <ArticleForm article={article} />
        </div>
    );
}
