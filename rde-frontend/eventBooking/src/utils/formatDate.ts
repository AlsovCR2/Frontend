export function formatDate(dateString: string): string {
	const options: Intl.DateTimeFormatOptions = {
		weekday: 'short',
		year: 'numeric',
		month: 'short',
		day: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
	};
	return new Date(dateString).toLocaleDateString(undefined, options);
}

export function formatDateComment(dateString: string): string {
	const options: Intl.DateTimeFormatOptions = {
		year: 'numeric',
		month: 'short',
		day: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
	};
	return new Date(dateString).toLocaleDateString(undefined, options);
}

export function formatDateTime(currentDateTime: string) {
	var date = new Date(currentDateTime);
	var year = date.getFullYear();
	var month = (date.getMonth() + 1).toString().padStart(2, '0');
	var day = date.getDate().toString().padStart(2, '0');
	var hour = date.getHours().toString().padStart(2, '0');
	var minutes = date.getMinutes().toString().padStart(2, '0');
	var seconds = date.getSeconds().toString().padStart(2, '0');

	var formattedDateTime = `${year}-${month}-${day} ${hour}:${minutes}:${seconds}`;

	return formattedDateTime;
}

export function formatDateTimeWithDate(currentDateTime: Date) {
	const year = currentDateTime.getFullYear();
	const month = (currentDateTime.getMonth() + 1).toString().padStart(2, '0');
	const day = currentDateTime.getDate().toString().padStart(2, '0');
	const hour = currentDateTime.getHours().toString().padStart(2, '0');
	const minutes = currentDateTime.getMinutes().toString().padStart(2, '0');
	const seconds = currentDateTime.getSeconds().toString().padStart(2, '0');

	return `${year}-${month}-${day} ${hour}:${minutes}:${seconds}`;
}
