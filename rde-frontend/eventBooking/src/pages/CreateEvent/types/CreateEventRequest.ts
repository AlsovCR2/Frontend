export type CreateEventRequest = {
	name: string;
	description: string;
	datetime: string;
	img: string;
	capacity: number;
	availability: number;
	status: string;
	category: string;
	target: string;
	modality: string;
	user_id: string;
	place_id: string;
};
