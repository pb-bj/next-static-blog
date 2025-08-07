import data from '@/data/posts.json';
import { NextResponse } from 'next/server';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
	const { id } = await params;
	if (!id) {
		return NextResponse.json({ error: 'id not found' }, { status: 404 });
	}
	const post = data.posts.find((post) => post.id === id);

	if (!post) return NextResponse.json({ error: 'Post not found' }, { status: 404 });

	return NextResponse.json(post);
}
