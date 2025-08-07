import { Post } from '@/types/Post';

export async function getAllPost(): Promise<Post[]> {
	const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/posts`);
	if (!response.ok) {
		throw new Error('Failed to get posts');
	}

	const posts = await response.json();
	return posts;
}

export async function getSinglePost(id: string): Promise<Post> {
	const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/posts/${id}`);
	if (!response.ok) {
		throw new Error('Failed to get single post');
	}
	const post = await response.json();

	return post;
}
