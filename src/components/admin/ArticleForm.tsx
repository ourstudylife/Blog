'use client';

import React from 'react';
import { saveArticleAction } from '@/actions/articleActions';
import { Article, categories } from '@/data/mockData';

interface ArticleFormProps {
    article?: Article;
}

export default function ArticleForm({ article }: ArticleFormProps) {
    return (
        <form action={saveArticleAction} className="space-y-6 max-w-2xl bg-white p-8 rounded-lg shadow">
            <input type="hidden" name="id" value={article?.id || ''} />

            <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700">Başlık</label>
                <input
                    type="text"
                    name="title"
                    id="title"
                    defaultValue={article?.title}
                    required
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm p-2 border"
                />
            </div>

            <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700">Kategori</label>
                <select
                    name="category"
                    id="category"
                    defaultValue={article?.category}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm p-2 border"
                >
                    {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
            </div>

            <div>
                <label htmlFor="author" className="block text-sm font-medium text-gray-700">Yazar</label>
                <input
                    type="text"
                    name="author"
                    id="author"
                    defaultValue={article?.author}
                    required
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm p-2 border"
                />
            </div>

            <div>
                <label htmlFor="image" className="block text-sm font-medium text-gray-700">Görsel URL</label>
                <input
                    type="text"
                    name="image"
                    id="image"
                    defaultValue={article?.image}
                    placeholder="/images/logo.png"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm p-2 border"
                />
            </div>

            <div>
                <label htmlFor="content" className="block text-sm font-medium text-gray-700">İçerik</label>
                <textarea
                    name="content"
                    id="content"
                    rows={10}
                    defaultValue={article?.content}
                    required
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm p-2 border"
                />
            </div>

            <div className="flex justify-end">
                <button
                    type="submit"
                    className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                >
                    {article ? 'Güncelle' : 'Kaydet'}
                </button>
            </div>
        </form>
    );
}
