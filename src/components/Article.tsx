import { Post } from '@/types/Post';
import Image from 'next/image';
import Link from 'next/link';
import { truncateString } from '../utils';

type ArticleProps = {
	post: Post;
};

const Article = ({ post }: ArticleProps) => {
	return (
		<Link href={`/blog/${post.id}`}>
			<article className="w-full max-w-[800px] px-9 py-5 cursor-pointer my-8">
				{/* Categories */}
				<div className="flex flex-wrap items-center gap-2 text-sm mb-4">
					{post.categories.map((category, index) => (
						<div key={index} className="px-3 py-1 bg-gray-100 rounded-full text-center font-medium tracking-tight">
							{category}
						</div>
					))}
				</div>

				{/* Main Content: Text + Image */}
				<div className="flex items-start gap-4">
					{/* Text Content */}
					<div className="flex-1">
						<h2 className="text-2xl font-bold tracking-tight mb-2">{post.title}</h2>
						<p className="text-gray-600 tracking-tight text-justify line-clamp-3">{truncateString(post.content, 142)}</p>
					</div>

					<div className="hidden md:block flex-shrink-0">
						<div className="relative w-[200px] h-[150px]">
							<Image src={post.image} alt={post.title} fill className="object-cover rounded-md" priority={false} />
						</div>
					</div>
				</div>

				{/* Author and Date */}
				<div className="flex items-center gap-5 mt-3 text-sm tracking-tight">
					<div className="flex gap-2 items-center">
						<div className="relative w-[25px] h-[25px]">
							<Image src={post.author.image} alt={post.author.name} fill className="object-fill rounded-full" priority={false} />
						</div>
						<div>{post.author.name}</div>
					</div>
					<div>{post.date}</div>
				</div>
			</article>
		</Link>
	);
};

export default Article;
