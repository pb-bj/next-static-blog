import { Post } from '@/types/Post';
import Image from 'next/image';

type ArticleDetailProps = {
	post: Post;
};

const ArticleDetail = ({ post }: ArticleDetailProps) => {
	return (
		<section className="w-full px-3 sm:px-6 md:px-12 lg:px-24">
			<article className="w-full max-w-[800px] mx-auto px-6 py-8">
				<div className="mb-6">
					<div className="relative w-full max-w-[300px] h-[200px] mx-auto">
						<Image src={post.image} alt={post.title} fill className="object-cover rounded-md" sizes="(max-width: 768px) 100vw, 300px" priority={true} />
					</div>
				</div>

				{/* Categories */}
				<div className="flex flex-wrap items-center gap-2 text-sm mb-6">
					{post.categories.map((category, index) => (
						<div key={index} className="px-3 py-1 bg-gray-100 rounded-full text-center font-medium tracking-tight">
							{category}
						</div>
					))}
				</div>

				<div>
					<h2 className="text-2xl font-bold tracking-tight mb-4">{post.title}</h2>
					<p className="text-gray-600 tracking-tight text-justify">{post.content}</p>
				</div>

				{/* Author and Date */}
				<div className="flex items-center gap-5 mt-6 text-sm tracking-tight">
					<div className="flex gap-2 items-center">
						<div className="relative w-[25px] h-[25px]">
							<Image src={post.author.image} alt={post.author.name} fill className="object-fill rounded-full" priority={false} />
						</div>
						<div>{post.author.name}</div>
					</div>
					<div>{post.date}</div>
				</div>
			</article>
		</section>
	);
};

export default ArticleDetail;
