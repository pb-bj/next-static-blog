export default function Loading() {
	return (
		<section className="w-full max-w-[800px] px-9 py-5 sm:px-6 md:px-30">
			<div className="animate-pulse space-y-6">
				{Array.from({ length: 3 }).map((_, i) => (
					<div key={i} className="border-b pb-5">
						<div className="h-6 bg-gray-300 rounded w-2/3 mb-2"></div>
						<div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
						<div className="h-32 bg-gray-200 rounded"></div>
					</div>
				))}
			</div>
		</section>
	);
}
