"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Article } from '@/data/mockData';
import { Calendar, User } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface ArticleCardProps {
    article: Article;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
    const { t } = useLanguage();

    return (
        <div className="group flex flex-col h-full bg-white border border-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <Link href={`/article/${article.slug}`} className="relative h-48 w-full overflow-hidden">
                <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-sm uppercase">
                    {article.category}
                </div>
            </Link>

            <div className="p-4 flex flex-col flex-grow">
                <div className="flex items-center text-xs text-gray-500 mb-2 space-x-3">
                    <span className="flex items-center"><User size={12} className="mr-1" /> {article.author}</span>
                    <span className="flex items-center"><Calendar size={12} className="mr-1" /> {article.date}</span>
                </div>

                <Link href={`/article/${article.slug}`}>
                    <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-red-600 transition-colors line-clamp-2">
                        {article.title}
                    </h3>
                </Link>

                <p className="text-gray-600 text-sm line-clamp-3 mb-4 flex-grow">
                    {article.content}
                </p>

                <Link href={`/article/${article.slug}`} className="text-red-600 text-sm font-semibold hover:underline mt-auto">
                    {t('read_more')} &rarr;
                </Link>
            </div>
        </div>
    );
};

export default ArticleCard;
