export type CommentRequest = {
	comment: string;
	datetime: string;
	userId: string;
	eventId: string;
};

export type CommentResponse = {
	id: string;
	comment: string;
	dateTime: string;
	userId: string;
	eventId: string;
};

export type EventsComments = {
	commentsModelList: CommentResponse[];
};
