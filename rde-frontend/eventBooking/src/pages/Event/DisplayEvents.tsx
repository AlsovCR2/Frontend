import React, { useState, useEffect, useContext } from 'react';
import { Row, Col, Card, Container, Button } from 'react-bootstrap';
import { EditedEvent, Event } from './types/Event';
import { fetchEvents, updateEvent } from '../../services/events.service';
import PopAlert from '../../components/PopAlert';
import EventDetailed from './EventDetailed';
import { SearchContext } from '../../App';
import { translateEnumValue } from '../../utils/translate';
import { formatDate, formatDateTimeWithDate } from '../../utils/formatDate';
import { EventStatus } from '../CreateEvent/constants';

interface Props {
	searchTerm: string;
}

const DisplayEvents: React.FC<Props> = ({ searchTerm }) => {
	const [events, setEvents] = useState<Event[]>([]);
	const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
	const [isDetailedShowing, setIsDetailedShowing] = useState(false);
	const [message, setMessage] = useState('');
	const [option, setOption] = useState(0);
	const { searchDate } = useContext(SearchContext);

	useEffect(() => {
		const fetchData = async () => {
			try {
				const data = await fetchEvents();
				const currentDate = new Date();

				const updatedEvents = data.map(event => ({
					...event,
					datetime: new Date(event.datetime),
					status:
						new Date(event.datetime) < currentDate
							? EventStatus.Finished
							: event.status,
				}));

				setEvents(updatedEvents);

				updatedEvents.forEach(async event => {
					if (event.status === EventStatus.Finished) {
						try {
							const formattedDateTime = formatDateTimeWithDate(event.datetime);
							const editedEvent: EditedEvent = {
								...event,
								datetime: formattedDateTime,
								status: EventStatus.Finished,
							};

							await updateEvent(editedEvent);

							const updatedData = await fetchEvents();
							setEvents(updatedData);
						} catch (error) {}
					}
				});
			} catch (error) {
				setMessage(String(error));
				setOption(0);
			}
		};

		fetchData();
	}, []);

	const filteredEvents = events.filter(event => {
		const eventMatchesSearchTerm =
			event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
			event.description.toLowerCase().includes(searchTerm.toLowerCase());

		const selectedDate = searchDate ? new Date(searchDate) : null;

		const eventDate = new Date(event.datetime);

		const eventMatchesSearchDate =
			!selectedDate || eventDate.toDateString() === selectedDate.toDateString();

		const now = new Date();
		const eventIsNotPast = eventDate >= now;

		return eventMatchesSearchTerm && eventMatchesSearchDate && eventIsNotPast;
	});

	const selectEvent = (eventId: string) => {
		const eventData = events.find(event => event.id === eventId) || null;
		setSelectedEvent(eventData);
		setIsDetailedShowing(true);
	};

	return (
		<>
			{isDetailedShowing && selectedEvent ? (
				<EventDetailed
					event={selectedEvent}
					setIsDetailedShowing={setIsDetailedShowing}
				/>
			) : (
				<Container>
					{searchTerm!="" || searchDate !=null?<h2>No hay resultados para: {searchTerm}  {searchDate?.slice(0,10)}</h2>:<div></div>}
					<Row>
						{events.length === 0 && (
							<Col xs={12} className='mb-4 fs-4'>
								<p>No hay Eventos disponibles</p>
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
										<Card.Subtitle>
											{formatDate(String(event.datetime))}
										</Card.Subtitle>
										<Card.Text>
											{event.description.length > 75
												? `${event.description.substring(0, 75)}...`
												: event.description}
										</Card.Text>
										<Button
											variant='primary'
											onClick={() => selectEvent(event.id)}
										>
											Ver detalles
										</Button>
									</Card.Body>
								</Card>
							</Col>
						))}
					</Row>
					<PopAlert message={message} setMessage={setMessage} option={option} />
				</Container>
			)}
		</>
	);
};

export default DisplayEvents;
