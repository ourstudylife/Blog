import fs from 'fs';
import path from 'path';
import { Article } from '@/data/mockData';
import {
    fetchArticlesFromWordPress,
    fetchArticleBySlugFromWordPress,
    Article as WPArticle,
} from './wordpress-client';

const DB_PATH = path.join(process.cwd(), 'src/data/articles.json');

// Helper function to normalize category names
function normalizeCategory(category: string): string {
    return category
        .replace(/İ/g, 'i')
        .replace(/I/g, 'i')
        .toLowerCase()
        .replace(/ğ/g, 'g')
        .replace(/ü/g, 'u')
        .replace(/ş/g, 's')
        .replace(/ı/g, 'i')
        .replace(/ö/g, 'o')
        .replace(/ç/g, 'c');
}

// Convert WordPress article to local Article type
function convertWPArticle(wpArticle: WPArticle): Article {
    return {
        id: wpArticle.id,
        title: wpArticle.title,
        slug: wpArticle.slug,
        category: wpArticle.category,
        image: wpArticle.image,
        content: wpArticle.content,
        author: wpArticle.author,
        date: wpArticle.date,
        isFeatured: wpArticle.isFeatured,
    };
}

// Fetch articles from local JSON
async function fetchFromLocal(): Promise<Article[]> {
    try {
        const data = await fs.promises.readFile(DB_PATH, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading local articles:', error);
        return [];
    }
}

/**
 * Get all articles - tries WordPress first, falls back to local JSON
 */
export async function getArticles(): Promise<Article[]> {
    // Try WordPress first
    const wpArticles = await fetchArticlesFromWordPress();

    if (wpArticles.length > 0) {
        console.log('✅ Using WordPress data');
        return wpArticles.map(convertWPArticle);
    }

    // Fallback to local JSON
    console.log('📄 Using local JSON data');
    return await fetchFromLocal();
}

/**
 * Get article by slug
 */
export async function getArticleBySlug(slug: string): Promise<Article | null> {
    // Try WordPress first
    const wpArticle = await fetchArticleBySlugFromWordPress(slug);

    if (wpArticle) {
        console.log('✅ Found article in WordPress');
        return convertWPArticle(wpArticle);
    }

    // Fallback to local JSON
    console.log('📄 Searching local JSON');
    const articles = await fetchFromLocal();
    return articles.find((article) => article.slug === slug) || null;
}

/**
 * Get article by ID
 */
export async function getArticleById(id: number): Promise<Article | null> {
    const articles = await getArticles();
    return articles.find((article) => article.id === id) || null;
}

/**
 * Save article (local JSON only - use WordPress admin for WP content)
 */
export async function saveArticle(article: Partial<Article>): Promise<void> {
    console.log('⚠️ Saving to local JSON only. Use WordPress admin for WordPress content.');
    let articles = await fetchFromLocal();

    if (article.id) {
        const index = articles.findIndex((a) => a.id === article.id);
        if (index !== -1) {
            articles[index] = { ...articles[index], ...article } as Article;
        }
    } else {
        const newArticle = {
            ...article,
            id: Math.max(...articles.map((a) => a.id), 0) + 1,
            slug:
                article.title
                    ?.toLowerCase()
                    .replace(/[^a-z0-9ğüşıöçİ\s-]/g, '')
                    .replace(/\s+/g, '-')
                    .replace(/ğ/g, 'g')
                    .replace(/ü/g, 'u')
                    .replace(/ş/g, 's')
                    .replace(/ı/g, 'i')
                    .replace(/ö/g, 'o')
                    .replace(/ç/g, 'c')
                    .replace(/İ/g, 'i') || 'untitled',
            date: new Date().toLocaleDateString('en-US', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
            }),
        } as Article;
        articles.unshift(newArticle);
    }

    await fs.promises.writeFile(DB_PATH, JSON.stringify(articles, null, 2));
}

/**
 * Get articles by category
 */
export async function getArticlesByCategory(categorySlug: string): Promise<Article[]> {
    const articles = await getArticles();

    return articles.filter((article) => {
        const normalizedCategory = normalizeCategory(article.category);
        return normalizedCategory === categorySlug;
    });
}

/**
 * Delete article (local JSON only)
 */
export async function deleteArticle(id: number): Promise<void> {
    console.log('⚠️ Deleting from local JSON only. Use WordPress admin for WordPress content.');
    let articles = await fetchFromLocal();
    articles = articles.filter((a) => a.id !== id);
    await fs.promises.writeFile(DB_PATH, JSON.stringify(articles, null, 2));
}
