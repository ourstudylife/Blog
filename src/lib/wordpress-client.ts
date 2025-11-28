/**
 * WordPress API Client
 * Handles all communication with WordPress REST API
 */

export interface WordPressArticleResponse {
    id: number;
    slug: string;
    title: { rendered: string };
    content: { rendered: string };
    excerpt: { rendered: string };
    date: string;
    _embedded?: {
        'wp:featuredmedia'?: Array<{ source_url: string }>;
        'wp:term'?: Array<Array<{ name: string }>>;
    };
    acf?: {
        author_name?: string;
        reading_time?: number;
        category?: string;
        arabic_text?: string;
        tags?: string;
        is_featured?: boolean;
    };
}

export interface WordPressSubjectResponse {
    id: number;
    slug: string;
    title: { rendered: string };
    content: { rendered: string };
    acf?: {
        icon?: string;
        description?: string;
        lesson_count?: number;
        duration?: string;
        level?: string;
        color?: string;
    };
}

export interface Article {
    id: number;
    title: string;
    slug: string;
    category: string;
    image: string;
    content: string;
    author: string;
    date: string;
    readingTime?: number;
    arabicText?: string;
    tags?: string[];
    isFeatured?: boolean;
}

export interface Subject {
    id: number;
    title: string;
    slug: string;
    description: string;
    icon: string;
    lessons: number;
    duration: string;
    level: string;
    color?: string;
}

const WORDPRESS_API_URL = process.env.WORDPRESS_API_URL || process.env.NEXT_PUBLIC_WORDPRESS_URL;
const TIMEOUT = parseInt(process.env.WORDPRESS_API_TIMEOUT || '5000');

/**
 * Fetch data from WordPress with timeout and error handling
 */
async function fetchWithTimeout(url: string, options: RequestInit = {}): Promise<Response> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), TIMEOUT);

    try {
        const response = await fetch(url, {
            ...options,
            signal: controller.signal,
            next: { revalidate: 60 }, // Revalidate every 60 seconds
        });
        clearTimeout(timeoutId);
        return response;
    } catch (error) {
        clearTimeout(timeoutId);
        throw error;
    }
}

/**
 * Fetch all articles from WordPress
 */
export async function fetchArticlesFromWordPress(): Promise<Article[]> {
    if (!WORDPRESS_API_URL) {
        console.warn('⚠️ WordPress API URL not configured');
        return [];
    }

    try {
        const response = await fetchWithTimeout(
            `${WORDPRESS_API_URL}/islamic_article?_embed&per_page=100`
        );

        if (!response.ok) {
            console.error('WordPress API error:', response.status, response.statusText);
            return [];
        }

        const posts: WordPressArticleResponse[] = await response.json();

        return posts.map((post) => {
            const featuredImage =
                post._embedded?.['wp:featuredmedia']?.[0]?.source_url || '/images/logo.png';

            // Get category from ACF or taxonomy
            const category = post.acf?.category ||
                post._embedded?.['wp:term']?.[0]?.[0]?.name ||
                'Quran';

            // Format date
            const date = new Date(post.date).toLocaleDateString('en-US', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
            });

            // Parse tags
            const tags = post.acf?.tags ? post.acf.tags.split(',').map((t) => t.trim()) : [];

            return {
                id: post.id,
                title: post.title.rendered,
                slug: post.slug,
                category: category,
                image: featuredImage,
                content: stripHtml(post.content.rendered),
                author: post.acf?.author_name || 'Admin',
                date: date,
                readingTime: post.acf?.reading_time || 5,
                arabicText: post.acf?.arabic_text,
                tags: tags,
                isFeatured: post.acf?.is_featured || false,
            };
        });
    } catch (error) {
        console.error('Error fetching articles from WordPress:', error);
        return [];
    }
}

/**
 * Fetch single article by slug from WordPress
 */
export async function fetchArticleBySlugFromWordPress(slug: string): Promise<Article | null> {
    if (!WORDPRESS_API_URL) {
        return null;
    }

    try {
        const response = await fetchWithTimeout(
            `${WORDPRESS_API_URL}/islamic_article?slug=${slug}&_embed`
        );

        if (!response.ok) {
            return null;
        }

        const posts: WordPressArticleResponse[] = await response.json();

        if (posts.length === 0) {
            return null;
        }

        const post = posts[0];
        const featuredImage =
            post._embedded?.['wp:featuredmedia']?.[0]?.source_url || '/images/logo.png';

        const category = post.acf?.category ||
            post._embedded?.['wp:term']?.[0]?.[0]?.name ||
            'Quran';

        const date = new Date(post.date).toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        });

        const tags = post.acf?.tags ? post.acf.tags.split(',').map((t) => t.trim()) : [];

        return {
            id: post.id,
            title: post.title.rendered,
            slug: post.slug,
            category: category,
            image: featuredImage,
            content: stripHtml(post.content.rendered),
            author: post.acf?.author_name || 'Admin',
            date: date,
            readingTime: post.acf?.reading_time || 5,
            arabicText: post.acf?.arabic_text,
            tags: tags,
            isFeatured: post.acf?.is_featured || false,
        };
    } catch (error) {
        console.error('Error fetching article by slug from WordPress:', error);
        return null;
    }
}

/**
 * Fetch all subjects from WordPress
 */
export async function fetchSubjectsFromWordPress(): Promise<Subject[]> {
    if (!WORDPRESS_API_URL) {
        console.warn('⚠️ WordPress API URL not configured');
        return [];
    }

    try {
        const response = await fetchWithTimeout(
            `${WORDPRESS_API_URL}/islamic_subject?per_page=100`
        );

        if (!response.ok) {
            console.error('WordPress API error:', response.status, response.statusText);
            return [];
        }

        const subjects: WordPressSubjectResponse[] = await response.json();

        return subjects.map((subject) => ({
            id: subject.id,
            title: subject.title.rendered,
            slug: subject.slug,
            description: subject.acf?.description || stripHtml(subject.content.rendered),
            icon: subject.acf?.icon || 'book-quran',
            lessons: subject.acf?.lesson_count || 0,
            duration: subject.acf?.duration || '4 weeks',
            level: subject.acf?.level || 'Beginner',
            color: subject.acf?.color,
        }));
    } catch (error) {
        console.error('Error fetching subjects from WordPress:', error);
        return [];
    }
}

/**
 * Strip HTML tags from content
 */
function stripHtml(html: string): string {
    return html.replace(/<[^>]*>/g, '').trim();
}

/**
 * Check if WordPress is available
 */
export async function checkWordPressConnection(): Promise<boolean> {
    if (!WORDPRESS_API_URL) {
        return false;
    }

    try {
        const response = await fetchWithTimeout(`${WORDPRESS_API_URL}`, { method: 'HEAD' });
        return response.ok;
    } catch {
        return false;
    }
}
