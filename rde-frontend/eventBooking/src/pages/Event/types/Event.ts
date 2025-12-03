import {
	EventCategory,
	EventTarget,
	EventModality,
	EventStatus,
} from '../../CreateEvent/constants';

export type Event = {
	id: string;
	name: string;
	description: string;
	datetime: Date;
	img: string;
	capacity: number;
	availability: number;
	status: EventStatus;
	category: EventCategory;
	target: EventTarget;
	modality: EventModality;
	user_id: string;
	site: string;
};

export type EventsResponse = {
	eventsModelList: Event[];
};

export interface EditedEvent extends Omit<Event, 'datetime'> {
	datetime: string;
}

export type BookEventRequest = {
	status: string;
	userId: string;
	eventId: string;
};
