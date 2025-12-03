export type Campus = {
	id: string;
	name: string;
	location: string;
	headquarters_id: string;
};

export type RegisterCampusRequest = {
	name: string;
	location: string;
	headquarters: string;
};
