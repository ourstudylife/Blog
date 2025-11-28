'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { saveArticle, deleteArticle as dbDeleteArticle } from '@/lib/db';
import { Article } from '@/data/mockData';

export async function saveArticleAction(formData: FormData) {
    const id = formData.get('id') ? parseInt(formData.get('id') as string) : 0;
    const title = formData.get('title') as string;
    const content = formData.get('content') as string;
    const category = formData.get('category') as string;
    const author = formData.get('author') as string;
    const image = formData.get('image') as string || '/images/logo.png'; // Default image

    // Simple slug generation
    const slug = title
        .toLowerCase()
        .replace(/ğ/g, 'g')
        .replace(/ü/g, 'u')
        .replace(/ş/g, 's')
        .replace(/ı/g, 'i')
        .replace(/ö/g, 'o')
        .replace(/ç/g, 'c')
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-');

    const article: Article = {
        id: id || Date.now(), // Simple ID generation for new posts
        title,
        slug,
        content,
        category,
        author,
        date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }),
        image,
        isFeatured: false
    };

    await saveArticle(article);
    revalidatePath('/');
    revalidatePath('/admin');
    redirect('/admin');
}

export async function deleteArticleAction(id: number) {
    await dbDeleteArticle(id);
    revalidatePath('/');
    revalidatePath('/admin');
}
