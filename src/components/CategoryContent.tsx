"use client";

import React from 'react';
import { Article } from '@/data/mockData';
import ArticleCard from '@/components/ArticleCard';
import Sidebar from '@/components/Sidebar';
import { useLanguage } from '@/context/LanguageContext';

interface CategoryContentProps {
    articles: Article[];
    slug: string;
}

export default function CategoryContent({ articles, slug }: CategoryContentProps) {
    const { t } = useLanguage();

    // Try to translate the category name
    const categoryName =
        slug === 'gundem' ? t('nav_agenda') :
            slug === 'saglik' ? t('nav_health') :
                slug === 'hayat' ? t('nav_life') :
                    slug === 'aile' ? t('nav_family') :
                        slug === 'kultur' ? t('nav_culture') :
                            slug === 'tarih' ? t('nav_history') :
                                slug === 'bilim' ? t('nav_science') :
                                    slug === 'teknoloji' ? t('nav_technology') :
                                        slug.toUpperCase();

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content Area */}
            <div className="lg:col-span-2">
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-gray-100 pb-2">
                        <span className="border-b-2 border-red-600 pb-2 -mb-2.5 inline-block">{categoryName}</span>
                    </h1>

                    {articles.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {articles.map((article) => (
                                <ArticleCard key={article.id} article={article} />
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white p-8 rounded-lg border border-gray-100 text-center text-gray-500">
                            {t('no_content')}
                        </div>
                    )}
                </div>
            </div>

            {/* Sidebar Area */}
            <div className="lg:col-span-1">
                <Sidebar />
            </div>
        </div>
    );
}
