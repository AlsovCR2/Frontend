import React, { useContext, useEffect, useState } from 'react';
import {
	Row,
	Col,
	Card,
	Container,
	Button,
	Tooltip,
	OverlayTrigger,
	TooltipProps,
} from 'react-bootstrap';
import { EditedEvent, Event } from './types/Event';
import {
	deleteEvent,
	fetchEventsByOrganizer,
	updateEvent,
} from '../../services/events.service';
import { decodeToken } from '../../utils/jwtUtils';
import PopAlert from '../../components/PopAlert';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faPenAlt, faBan } from '@fortawesome/free-solid-svg-icons';
import DeleteModal from './DeleteEventModal';
import EditEventModal from './EditEventModal';
import PublicNavBar from '../../components/PublicNavBar';
import { SearchContext } from '../../App';
import EventDetailed from './EventDetailed';
import { formatDate, formatDateTime } from '../../utils/formatDate';
import { translateEnumValue } from '../../utils/translate';

const DisplayCreatedEvents: React.FC = () => {
	const { searchTerm, searchDate } = useContext(SearchContext);
	const [createdEvents, setCreatedEvents] = useState<Event[]>([]);
	const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
	const [isDetailedShowing, setIsDetailedShowing] = useState(false);
	const [userId, setUserId] = useState<string | null>(null);
	const [message, setMessage] = useState('');
	const [option, setOption] = useState(0);
	const [showModal, setShowModal] = useState(false);
	const [showModalEdit, setShowModalEdit] = useState(false);
	const [selectedId, setSelectedId] = useState<string | null>(null);
	const [eventName, setEventName] = useState<string>('');
	const [editedEvent, setEditedEvent] = useState<EditedEvent | null>(null);

	const renderTooltip = (tooltipText: string) => (props: TooltipProps) => (
		<Tooltip id='button-tooltip' {...props}>
			{tooltipText}
		</Tooltip>
	);

	const fetchUserData = async () => {
		try {
			const user_token = localStorage.getItem('token') || '';
			const decodedT = decodeToken(user_token);
			const user_id = decodedT?.id;

			if (user_id) {
				setUserId(user_id);
				const data = await fetchEventsByOrganizer(user_id);
				setCreatedEvents(data);
			} else {
				setMessage('ID del usuario indefinido');
				setOption(1);
			}
		} catch (error) {}
	};

	useEffect(() => {
		fetchUserData();
	}, []);

	const deleteEventHandler = async (eventId: string) => {
		setShowModal(false);
		try {
			const response = await deleteEvent(eventId);
			setCreatedEvents(createdEvents.filter(event => event.id !== eventId));
			setMessage(response);
			setOption(1);
		} catch (error) {
			setMessage(String(error));
			setOption(0);
		}
	};

	const updateEventHandler = async (eventData: EditedEvent) => {
		setShowModalEdit(false);
		try {
			const formattedDateTime = formatDateTime(eventData.datetime);
			const updatedEvent = { ...eventData, datetime: formattedDateTime };
			const response = await updateEvent(updatedEvent);
			await fetchUserData();

			setMessage(response);
			setOption(1);
		} catch (error) {
			setMessage('Selecciona una fecha que sea igual o posterior a hoy.');
			setOption(0);
		}
	};

	const handleConfirmDelete = () => {
		if (selectedId) {
			deleteEventHandler(selectedId);
		}
	};

	const handleConfirmEdit = (updatedEvent: EditedEvent) => {
		updateEventHandler(updatedEvent);
	};

	const handleShowModalEdit = (eventToEdit: Event) => {
		const editedEvent: EditedEvent = {
			...eventToEdit,
			datetime: new Date(eventToEdit.datetime).toISOString().slice(0, 16),
		};
		setEditedEvent(editedEvent);
		setShowModalEdit(true);
	};

	const handleShowModalDelete = (eventId: string, eventName: string) => {
		setSelectedId(eventId);
		setEventName(eventName);
		setShowModal(true);
	};

	const selectEvent = (eventId: string) => {
		const event = createdEvents.find(event => event.id === eventId);
		setSelectedEvent(event || null);
		setIsDetailedShowing(true);
	};

	const filteredEvents = createdEvents.filter(event => {
		if (!event.name || !event.description) return false;

		const eventMatchesSearchTerm =
			event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
			event.description.toLowerCase().includes(searchTerm.toLowerCase());

		const eventDate = new Date(event.datetime);

		const eventDateWithoutTime = new Date(
			eventDate.getFullYear(),
			eventDate.getMonth(),
			eventDate.getDate(),
		);

		return (
			eventMatchesSearchTerm &&
			(!searchDate ||
				eventDateWithoutTime.getTime() === new Date(searchDate).getTime())
		);
	});

	return (
		<>
			<PublicNavBar />
			{isDetailedShowing && selectedEvent ? (
				<EventDetailed
					event={selectedEvent}
					setIsDetailedShowing={setIsDetailedShowing}
				/>
			) : (
				<Container>
						{searchTerm!="" || searchDate !=null?<h2>No hay resultados para: {searchTerm}  {searchDate?.slice(0,10)}</h2>:<div></div>}
					<Row>
						{createdEvents.length === 0 && (
							<Col xs={12} className='mb-4 fs-4'>
								<p>No hay Eventos Creados Disponibles</p>
							</Col>
						)}
						{filteredEvents.map(event => (
							<Col key={event.id} xs={12} sm={6} md={4} lg={3} className='mb-4'>
								<Card className='shadow-lg event-card'>
									<Card.Header>
										{translateEnumValue('EventCategory', event.category)}
									</Card.Header>
									<Card.Img
										variant='top'
										src={event.img}
										className='event-card-img'
									/>
									<Card.Body>
										<Card.Title>{event.name}</Card.Title>
										<Card.Subtitle className='mt-2 mb-2'>
											{formatDate(String(event.datetime))}
										</Card.Subtitle>
										<Card.Text>
											{event.description.length > 75
												? `${event.description.substring(0, 75)}...`
												: event.description}
										</Card.Text>
										<OverlayTrigger
											placement='top'
											delay={{ show: 250, hide: 400 }}
											overlay={renderTooltip('Ver detalles')}
										>
											<Button
												variant='primary'
												onClick={() => selectEvent(event.id)}
											>
												<FontAwesomeIcon icon={faEye} />
											</Button>
										</OverlayTrigger>
										<OverlayTrigger
											placement='top'
											delay={{ show: 250, hide: 400 }}
											overlay={renderTooltip('Editar Evento')}
										>
											<Button
												variant='primary'
												onClick={() => handleShowModalEdit(event)}
												style={{ margin: '0px 10px 0px 10px' }}
											>
												<FontAwesomeIcon icon={faPenAlt} />
											</Button>
										</OverlayTrigger>
										<OverlayTrigger
											placement='top'
											delay={{ show: 250, hide: 400 }}
											overlay={renderTooltip('Eliminar Evento')}
										>
											<Button
												variant='danger'
												onClick={() =>
													handleShowModalDelete(event.id, event.name)
												}
											>
												<FontAwesomeIcon icon={faBan} />
											</Button>
										</OverlayTrigger>
									</Card.Body>
								</Card>
							</Col>
						))}
					</Row>
					<DeleteModal
						show={showModal}
						handleClose={() => setShowModal(false)}
						handleConfirm={handleConfirmDelete}
						selectedEventName={eventName}
					/>
					{editedEvent && (
						<EditEventModal
							show={showModalEdit}
							handleClose={() => setShowModalEdit(false)}
							handleConfirm={handleConfirmEdit}
							event={{ ...editedEvent, datetime: new Date(editedEvent.datetime) }}
						/>
					)}
					<PopAlert message={message} setMessage={setMessage} option={option} />
				</Container>
			)}
		</>
	);
};

export default DisplayCreatedEvents;
