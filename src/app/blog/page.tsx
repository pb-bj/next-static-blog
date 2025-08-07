import Article from '@/components/Article';
import { getAllPost } from '@/lib/api/post';

export default async function BlogPage() {
	const posts = await getAllPost();
	return (
		<section className="w-full px-3 sm:px-6 md:px-30">
			{posts.length === 0 && <p className="text-gray-300 flex items-center justify-center mx-auto min-h-screen">No article found</p>}
			{posts.map((post) => (
				<Article key={post.id} post={post} />
			))}
		</section>
	);
}
