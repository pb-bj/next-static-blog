import ArticleDetail from '@/components/ArticleDetail';
import { getSinglePost } from '@/lib/api/post';

export default async function BlogDetailPage({ params }: { params: Promise<{ id: string }> }) {
	const { id } = await params;
	const post = await getSinglePost(id);

	return <ArticleDetail post={post} />;
}
