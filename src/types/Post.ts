import { Author } from './author';

export type Post = {
	id: string;
	title: string;
	content: string;
	date: string;
	reading_min: string;
	categories: string[];
	author: Author;
	image: string;
};
