const CarouselBlog = () => {
	const categories = ['Health', 'Software Development', 'Self Improvement', 'Technologies'];
	return (
		<>
			{categories.map((category, i) => (
				<div key={i} className="border bg-gray-100 rounded-full text-sm px-4 py-2 hover:border-gray-400">
					{category}
				</div>
			))}
		</>
	);
};

export default CarouselBlog;
