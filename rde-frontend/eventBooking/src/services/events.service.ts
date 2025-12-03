import { CreateEventRequest } from '../pages/CreateEvent/types/CreateEventRequest';
import { doDelete, doGet, doPost, doPut } from './http.service';
import {
	Headquarter,
	RegisterHeadquarterRequest,
} from '../pages/Headquarter/types/Headquarter';
import { Campus, RegisterCampusRequest } from '../pages/Campus/types/Campus';
import { Place, RegisterPlaceRequest } from '../pages/Places/types/Place';
import {
	ApprovalEventRequest,
	EventWithApproval,
	EventsWithApprovalResponse,
	Status,
} from '../pages/Admin/types/EventWithApproval';
import {
	EventsResponse,
	Event,
	BookEventRequest,
	EditedEvent,
} from '../pages/Event/types/Event';
import {
	CommentRequest,
	CommentResponse,
	EventsComments,
} from '../pages/Event/types/CommentRequest';

export const createEventService = async (
	event: CreateEventRequest,
): Promise<String> => {
	const response = await doPost<CreateEventRequest, String>(
		event,
		'/api/public/events/create',
	);

	return response;
};

export const registerHeadquarter = async (
	headquarter: RegisterHeadquarterRequest,
): Promise<string> => {
	const response = await doPost<RegisterHeadquarterRequest, string>(
		headquarter,
		'/api/public/events/registerHeadquarter',
	);

	return response;
};

export const registerCampus = async (
	campus: RegisterCampusRequest,
): Promise<string> => {
	const response = await doPost<RegisterCampusRequest, string>(
		campus,
		'/api/public/events/registerCampus',
	);

	return response;
};
export const registerPlace = async (
	place: RegisterPlaceRequest,
): Promise<string> => {
	const response = await doPost<RegisterPlaceRequest, string>(
		place,
		'/api/public/events/registerPlace',
	);

	return response;
};

export const fetchHeadquarters = async (): Promise<Headquarter[]> => {
	const data = await doGet<Headquarter[]>('/api/public/events/getheadquarters');
	return data;
};

export const fetchCampuses = async (): Promise<Campus[]> => {
	const data = await doGet<Campus[]>('/api/public/events/getcampus');
	return data;
};

export const fetchPlaces = async (): Promise<Place[]> => {
	const data = await doGet<Place[]>('/api/public/events/getplaces');
	return data;
};

export const fetchEvents = async (): Promise<Event[]> => {
	const data = await doGet<EventsResponse>('/api/public/events/getEvents');
	return data.eventsModelList;
};

export const fetchEventBookingByUser = async (
	userId: string,
): Promise<Event[]> => {
	const data = await doGet<EventsResponse>(
		`/api/public/events/getbooking/${userId}`,
	);
	return data.eventsModelList;
};

export const fetchEventsByOrganizer = async (
	userId: string,
): Promise<Event[]> => {
	const data = await doGet<EventsResponse>(
		`/api/public/events/getEventsByOrganizer/${userId}`,
	);
	return data.eventsModelList;
};

export const fetchEventsWithApprovals = async (): Promise<
	EventWithApproval[]
> => {
	const data = await doGet<EventsWithApprovalResponse>(
		'/api/public/events/getEventsWithApprovals',
	);

	if (data!=undefined){
		return data.eventsWithApprovalModelList;
	}

	const emptyEventsWithApprovalResponse: EventsWithApprovalResponse = {
		eventsWithApprovalModelList: [],
	};
	return emptyEventsWithApprovalResponse.eventsWithApprovalModelList;

	
};

export const updateEventApproval = async (
	eventId: string,
	adminId: string,
	approvalStatus: Status,
	rejectionReason: string,
): Promise<string> => {
	const payload: ApprovalEventRequest = {
		adminId: adminId,
		status: approvalStatus === Status.APPROVED ? 'APPROVED' : 'REJECTED',
		reason: approvalStatus === Status.REJECTED ? rejectionReason : '',
	};

	const data = await doPut<ApprovalEventRequest, string>(
		payload,
		`/api/public/events/approvalsEvent/${eventId}`,
	);
	return data;
};

export const bookEvent = async (
	bookingData: BookEventRequest,
): Promise<string> => {
	const response = await doPost<BookEventRequest, string>(
		bookingData,
		'/api/public/events/registerbooking',
	);
	return response;
};

export const updateEvent = async (eventData: EditedEvent): Promise<string> => {
	const response = await doPut<EditedEvent, string>(
		eventData,
		'/api/public/events/updateEvent',
	);
	return response;
};

export const deleteEvent = async (eventId: string): Promise<string> => {
	const path = `/api/public/events/deleteEvent/${eventId}`;
	const response = await doDelete<string>(path);
	return response;
};

export const publishComment = async (
	comment: CommentRequest,
): Promise<string> => {
	const response = await doPost<CommentRequest, string>(
		comment,
		'/api/public/events/comments/publish',
	);
	return response;
};

export const deleteComment = async (id: string): Promise<string> => {
	const response = await doDelete<string>(
		`/api/public/events/comments/delete/${id}`,
	);
	return response;
};

export const getCommentsByEvent = async (
	eventId: string,
): Promise<CommentResponse[]> => {
	const data = await doGet<EventsComments>(
		`/api/public/events/getCommentsByEvent/${eventId}`,
	);
	if(data ==undefined){
		const emptyComments: EventsComments = {
			commentsModelList: [],
		};
		return emptyComments.commentsModelList;
	}
	return data.commentsModelList;
};
