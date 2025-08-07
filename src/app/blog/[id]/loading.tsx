export default function Loading() {
	return (
		<section className="w-full px-3 sm:px-6 md:px-12 lg:px-24">
			<article className="w-full max-w-[800px] mx-auto px-6 py-8 animate-pulse">
				{/* Image placeholder */}
				<div className="mb-6 flex justify-center">
					<div className="w-[300px] h-[200px] bg-gray-200 rounded-md"></div>
				</div>

				{/* Categories skeleton */}
				<div className="flex flex-wrap items-center gap-2 text-sm mb-6">
					{Array.from({ length: 2 }).map((_, i) => (
						<div key={i} className="w-24 h-6 bg-gray-200 rounded-full"></div>
					))}
				</div>

				{/* Title skeleton */}
				<div className="h-7 bg-gray-300 rounded w-3/4 mb-4"></div>

				{/* Content skeleton */}
				<div className="space-y-3">
					{Array.from({ length: 8 }).map((_, i) => (
						<div key={i} className="h-4 bg-gray-200 rounded w-full"></div>
					))}
				</div>

				{/* Author and Date skeleton */}
				<div className="flex items-center gap-5 mt-6 text-sm tracking-tight">
					<div className="flex gap-2 items-center">
						<div className="w-[25px] h-[25px] bg-gray-200 rounded-full"></div>
						<div className="h-4 w-24 bg-gray-200 rounded"></div>
					</div>
					<div className="h-4 w-16 bg-gray-200 rounded"></div>
				</div>
			</article>
		</section>
	);
}
