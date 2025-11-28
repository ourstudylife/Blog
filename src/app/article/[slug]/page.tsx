
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getArticleBySlug, getArticles } from '@/lib/db';
import Sidebar from '@/components/Sidebar';
import AdComponent from '@/components/AdComponent';
import { Calendar, User, Clock, Share2 } from 'lucide-react';

interface PageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    const articles = await getArticles();
    return articles.map((article) => ({
        slug: article.slug,
    }));
}

export default async function ArticlePage({ params }: PageProps) {
    const { slug } = await params;
    const article = await getArticleBySlug(slug);

    if (!article) {
        notFound();
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Article Content */}
            <article className="lg:col-span-2 bg-white p-6 md:p-8 rounded-lg border border-gray-100 shadow-sm">
                <header className="mb-8">
                    <div className="flex items-center space-x-2 mb-4">
                        <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-sm uppercase">
                            {article.category}
                        </span>
                    </div>

                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                        {article.title}
                    </h1>

                    <div className="flex flex-wrap items-center text-sm text-gray-500 gap-4 border-b border-gray-100 pb-6">
                        <div className="flex items-center">
                            <User size={16} className="mr-2 text-red-600" />
                            <span className="font-medium text-gray-700">{article.author}</span>
                        </div>
                        <div className="flex items-center">
                            <Calendar size={16} className="mr-2 text-red-600" />
                            <span>{article.date}</span>
                        </div>
                        <div className="flex items-center">
                            <Clock size={16} className="mr-2 text-red-600" />
                            <span>5 dk okuma</span>
                        </div>
                    </div>
                </header>

                <div className="relative w-full h-[300px] md:h-[400px] mb-8 rounded-lg overflow-hidden">
                    <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                <div className="prose prose-lg max-w-none text-gray-700">
                    <div className="whitespace-pre-wrap leading-relaxed">
                        {article.content}
                    </div>
                </div>

                {/* Ad Slot */}
                <AdComponent slotId="article-bottom-1" />

                <div className="mt-10 pt-6 border-t border-gray-100 flex justify-between items-center">
                    <div className="flex space-x-2">
                        <span className="text-gray-500 text-sm font-medium">Etiketler:</span>
                        <Link href="#" className="text-sm text-red-600 hover:underline">#insan</Link>
                        <Link href="#" className="text-sm text-red-600 hover:underline">#hayat</Link>
                        <Link href="#" className="text-sm text-red-600 hover:underline">#{article.category.toLowerCase()}</Link>
                    </div>
                    <button className="flex items-center text-gray-500 hover:text-red-600 transition-colors">
                        <Share2 size={18} className="mr-2" />
                        <span className="text-sm font-medium">Paylaş</span>
                    </button>
                </div>
            </article>

            {/* Sidebar */}
            <div className="lg:col-span-1">
                <Sidebar />
            </div>
        </div>
    );
}
