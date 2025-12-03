// Constantes utilizadas por la creacion de eventos
export enum EventCategory {
	Festival = 'FESTIVAL',
	Library = 'LIBRARY',
	Sport = 'SPORT',
	Conference = 'CONFERENCE',
	Workshop = 'WORKSHOP',
}

export enum EventTarget {
	General = 'GENERAL',
	Adult = 'ADULT',
}

export enum EventModality {
	Virtual = 'VIRTUAL',
	Onsite = 'ONSITE',
}

export enum EventStatus {
	Active = 'ACTIVE',
	Canceled = 'CANCELED',
	Finished = 'FINISHED',
}

export enum EventApproval {
	Approved = 'APPROVED',
	Rejected = 'REJECTED',
}
