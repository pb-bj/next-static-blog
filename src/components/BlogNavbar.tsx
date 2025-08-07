import { menus } from '@/constant/menu';
import Link from 'next/link';
import SubMenu from './SubMenu';

const BlogNavbar = () => {
	return (
		<header className="w-full px-4 py-2.5 border-b">
			<nav className="flex justify-between items-center px-6">
				<Link href={'/'}>
					<h1 className="text-3xl font-bold tracking-tighter cursor-pointer">
						Arc<span className="text-orange-600">hive.</span>
					</h1>
				</Link>
				<div className="hidden sm:flex space-x-5 cursor-pointer font-semibold tracking-tight">
					{menus.map((menu) => (
						<Link href={menu.href} key={menu.id}>
							{menu.title}
						</Link>
					))}
				</div>
				<SubMenu />
			</nav>
		</header>
	);
};

export default BlogNavbar;
