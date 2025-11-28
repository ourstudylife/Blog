"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { categories } from '@/data/mockData';
import { useLanguage } from '@/context/LanguageContext';
import { Article } from '@/data/mockData';
import AdComponent from './AdComponent';

// We need to fetch articles client-side or pass them as props since this is now a client component
// For simplicity in this refactor, we'll fetch them inside a useEffect
// In a real app, passing data from server component is better, but this works for the demo

const Sidebar = () => {
    const { t } = useLanguage();
    const [popularArticles, setPopularArticles] = useState<Article[]>([]);

    useEffect(() => {
        // Fetch articles from our API route or just import mock data if we were server-side
        // Since we can't use 'fs' here, we'll fetch from an API endpoint we should create, 
        // OR for this specific step, we'll just use the mockData import which is safe for client
        // BUT the user wants persistence. 
        // Let's create a simple API route for articles to be clean, OR just use Server Actions?
        // Client components can't call async server functions directly in useEffect easily without a wrapper.
        // Let's use a simple fetch to a new API route.

        fetch('/api/articles')
            .then(res => res.json())
            .then(data => {
                setPopularArticles(data.slice(0, 3));
            })
            .catch(err => console.error(err));
    }, []);

    return (
        <aside className="space-y-8">
            {/* Categories Widget */}
            <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold text-gray-800 mb-4 border-l-4 border-red-600 pl-3">
                    {t('categories')}
                </h3>
                <ul className="space-y-2">
                    {categories.map((cat) => (
                        <li key={cat}>
                            <Link
                                href={`/category/${cat.toLowerCase().replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ç/g, 'c')}`}
                                className="block text-gray-600 hover:text-red-600 hover:bg-gray-50 px-2 py-1 rounded transition-colors"
                            >
                                {/* Try to translate category name if a key exists, else show original */}
                                {/* We map specific known categories to translation keys */}
                                {cat === 'GÜNDEM' ? t('nav_agenda') :
                                    cat === 'SAĞLIK' ? t('nav_health') :
                                        cat === 'HAYAT' ? t('nav_life') :
                                            cat === 'AİLE' ? t('nav_family') :
                                                cat === 'KÜLTÜR' ? t('nav_culture') :
                                                    cat === 'TARİH' ? t('nav_history') :
                                                        cat === 'BİLİM' ? t('nav_science') :
                                                            cat === 'TEKNOLOJİ' ? t('nav_technology') : cat}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Popular Articles Widget */}
            <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold text-gray-800 mb-4 border-l-4 border-red-600 pl-3">
                    {t('most_read')}
                </h3>
                <div className="space-y-4">
                    {popularArticles.map((article, index) => (
                        <div key={article.id} className="flex items-start space-x-3 group">
                            <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-gray-100 text-gray-500 font-bold rounded-full text-sm group-hover:bg-red-600 group-hover:text-white transition-colors">
                                {index + 1}
                            </div>
                            <div>
                                <Link href={`/article/${article.slug}`} className="text-sm font-medium text-gray-800 group-hover:text-red-600 transition-colors line-clamp-2">
                                    {article.title}
                                </Link>
                                <span className="text-xs text-gray-400 mt-1 block">{article.date}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Ad Slot */}
            <AdComponent slotId="sidebar-ad-1" label="Sponsor" />
        </aside>
    );
};

export default Sidebar;
