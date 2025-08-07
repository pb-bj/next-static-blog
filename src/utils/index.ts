export const truncateString = (text: string, maxLength: number) => {
	if (text.length > maxLength) {
		return text.substring(0, text.lastIndexOf(' ', maxLength)) + '...';
	}
	return text;
};
