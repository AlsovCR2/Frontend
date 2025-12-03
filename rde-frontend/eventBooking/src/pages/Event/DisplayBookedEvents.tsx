import React, { useState, useEffect, useContext } from 'react';
import { Row, Col, Card, Container, Button } from 'react-bootstrap';
import { Event } from './types/Event';
import { fetchEventBookingByUser } from '../../services/events.service';
import PopAlert from '../../components/PopAlert';
import EventDetailed from './EventDetailed';
import { SearchContext } from '../../App';
import { translateEnumValue } from '../../utils/translate';
import { formatDate } from '../../utils/formatDate';
import { decodeToken } from '../../utils/jwtUtils';
import PublicNavBar from '../../components/PublicNavBar';

const DisplayBookedEvents: React.FC = () => {
	const { searchTerm, searchDate } = useContext(SearchContext);
	const [events, setEvents] = useState<Event[]>([]);
	const [userId, setUserId] = useState<string | null>(null);
	const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
	const [isDetailedShowing, setIsDetailedShowing] = useState(false);
	const [message, setMessage] = useState('');
	const [option, setOption] = useState(0);

	useEffect(() => {
		const fetchData = async () => {
			try {
				const user_token = localStorage.getItem('token') || '';
				const decodedT = decodeToken(user_token);
				const user_id = decodedT?.id;

				if (user_id) {
					setUserId(user_id);
					const data = await fetchEventBookingByUser(user_id);
					setEvents(data);
				} else {
					setMessage('ID del usuario indefinido');
					setOption(0);
				}
			} catch (error) {}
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
						{events.length === 0 && (
							<Col xs={12} className='mb-4 fs-4'>
								<p>No hay Eventos Reservados Disponibles</p>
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

export default DisplayBookedEvents;
