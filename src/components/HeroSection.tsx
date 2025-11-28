import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Article } from '@/data/mockData';

interface HeroSectionProps {
    article: Article;
}

const HeroSection: React.FC<HeroSectionProps> = ({ article }) => {
    return (
        <section className="relative w-full h-[400px] md:h-[500px] rounded-xl overflow-hidden mb-8 group">
            <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

            <div className="absolute bottom-0 left-0 w-full p-6 md:p-10 text-white">
                <span className="inline-block bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-sm mb-3 uppercase tracking-wider">
                    {article.category}
                </span>
                <Link href={`/article/${article.slug}`}>
                    <h1 className="text-2xl md:text-4xl font-bold mb-3 leading-tight hover:text-gray-200 transition-colors">
                        {article.title}
                    </h1>
                </Link>
                <p className="text-gray-200 text-sm md:text-base mb-4 line-clamp-2 max-w-2xl">
                    {article.content}
                </p>
                <div className="flex items-center text-sm text-gray-300 space-x-4">
                    <span>{article.author}</span>
                    <span>•</span>
                    <span>{article.date}</span>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
