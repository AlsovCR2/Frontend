export type Place = {
	id: string;
	site: string;
	capacity: number;
	campus_id: string;
};

export type RegisterPlaceRequest = {
	site: string;
	capacity: number;
	campus_id: string;
};
