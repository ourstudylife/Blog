"use client";

import React from 'react';
import { Article } from '@/data/mockData';
import HeroSection from '@/components/HeroSection';
import ArticleCard from '@/components/ArticleCard';
import Sidebar from '@/components/Sidebar';
import { useLanguage } from '@/context/LanguageContext';

interface HomeContentProps {
    articles: Article[];
}

export default function HomeContent({ articles }: HomeContentProps) {
    const { t } = useLanguage();
    const featuredArticle = articles[0];
    const latestArticles = articles.slice(1);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content Area */}
            <div className="lg:col-span-2">
                {featuredArticle && <HeroSection article={featuredArticle} />}

                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-gray-100 pb-2">
                        <span className="border-b-2 border-red-600 pb-2 -mb-2.5 inline-block">{t('latest_articles')}</span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {latestArticles.map((article) => (
                            <ArticleCard key={article.id} article={article} />
                        ))}
                    </div>
                </div>
            </div>

            {/* Sidebar Area */}
            <div className="lg:col-span-1">
                <Sidebar />
            </div>
        </div>
    );
}
