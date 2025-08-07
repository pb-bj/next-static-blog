'use client';

import { menus } from '@/constant/menu';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const SubMenu = () => {
	const [isOpen, setIsOpen] = useState(false);
	return (
		<div className="relative sm:hidden cursor-pointer">
			<div onClick={() => setIsOpen(!isOpen)}>{!isOpen ? <Menu /> : <X />}</div>
			{isOpen && (
				<div className="bg-gray-50 shadow-sm mt-3 rounded-2xl p-5 absolute z-[999] top-8 right-1 flex flex-col space-y-6 cursor-pointer font-semibold tracking-tight">
					{menus.map((menu) => (
						<Link href={menu.href} key={menu.id} className="px-3" onClick={() => setIsOpen(false)}>
							{menu.title}
						</Link>
					))}
				</div>
			)}
		</div>
	);
};

export default SubMenu;
