import Link from 'next/link';
export default function Home() {
	return (
		<section className="flex items-center justify-center mt-44">
			<div className="flex flex-col items-center justify-center text-center px-4 py-12 max-w-4xl mx-auto">
				<h1 className="text-3xl md:text-5xl font-bold tracking-tighter text-gray-900 mb-1">Human Stories and Ideas</h1>
				<p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl">Discover inspiring stories, tutorials, and insights</p>
				<Link href="/blog" className="px-6 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-400 transition-colors font-medium">
					Start Reading
				</Link>
			</div>
		</section>
	);
}
