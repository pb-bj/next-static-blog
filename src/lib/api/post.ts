import { Post } from '@/types/Post';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_API_URL === 'development' ? 'http://localhost:3000' : '';

export async function getAllPost(): Promise<Post[]> {
	const response = await fetch(`${BASE_URL}/api/posts`, {
		cache: 'force-cache',
	});

	if (!response.ok) {
		throw new Error('Failed to get posts');
	}

	return await response.json();
}

export async function getSinglePost(id: string): Promise<Post> {
	const response = await fetch(`${BASE_URL}/api/posts/${id}`, {
		cache: 'force-cache',
	});

	if (!response.ok) {
		throw new Error('Failed to get single post');
	}

	return await response.json();
}
