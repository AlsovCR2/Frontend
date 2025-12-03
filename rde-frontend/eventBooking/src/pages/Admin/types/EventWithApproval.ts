import {
	EventCategory,
	EventModality,
	EventStatus,
} from '../../CreateEvent/constants';

export enum Status {
	PENDING = 'PENDING',
	APPROVED = 'APPROVED',
	REJECTED = 'REJECTED',
}

export type ApprovalEventRequest = {
	adminId: string;
	status: string;
	reason: string;
};

export type EventWithApproval = {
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
	place_id: string;
	approvalStatus: string;
	adminId: string;
	reason: string;
};

export type EventsWithApprovalResponse = {
	eventsWithApprovalModelList: EventWithApproval[];
};
