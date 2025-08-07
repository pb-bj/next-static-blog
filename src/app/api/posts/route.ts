import data from '@/data/posts.json';
import { NextResponse } from 'next/server';

export async function GET() {
	return NextResponse.json(data.posts);
}
