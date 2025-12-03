import 'bootstrap/dist/css/bootstrap.min.css';
import { Row, Col, Card, Container, Button } from 'react-bootstrap';
import DateDisplay from '../../components/DateDisplay';
import { BookEventRequest, Event } from './types/Event';
import { useState, useEffect } from 'react';
import { decodeToken } from '../../utils/jwtUtils';
import PopAlert from '../../components/PopAlert';
import { bookEvent } from '../../services/events.service';
import { translateEnumValue } from '../../utils/translate';
import Comments from './Comments';

const EventDetailed = ({
	event,
	setIsDetailedShowing,
}: {
	event: Event;
	setIsDetailedShowing: (value: boolean) => void;
}) => {
	const [message, setMessage] = useState('');
	const [option, setOption] = useState(0);
	const [userIdentifier, setUserIdentifier] = useState<string>('');
	const [myEvent, setMyEvent] = useState<boolean>(false);

	useEffect(() => {
		const user_token = localStorage.getItem('token') || '';
		try {
			const decodedT = decodeToken(user_token);
			setUserIdentifier(decodedT?.id || '');
			setMyEvent(decodedT?.id === event.user_id);
		} catch (error) {
			setMessage(`Error al obtener el token: ${error}`);
			setOption(0);
		}
	}, []);

	const handleBookEvent = async (id: string) => {
		try {
			const bookingData: BookEventRequest = {
				status: 'active',
				userId: userIdentifier,
				eventId: id,
			};
			await bookEvent(bookingData);
			setMessage('Evento Reservado');
			setOption(1);
		} catch (error) {
			setMessage(`Error al reservar el evento: ${error}`);
			setOption(0);
		}
	};

	return (
		<Container>
			<Row className='justify-content-center'>
				<Col key={event.id} xs={12} md={10} className='mb-4'>
					<Card>
						<Card.Header className='text-center'>
							{translateEnumValue('EventCategory', event.category)}
						</Card.Header>
						<Card.Body>
							<Row>
								<Col md={8} className='text-center'>
									<Card.Title className='mb-3'>{event.name}</Card.Title>
									<Card.Subtitle className='mb-3'>
										<DateDisplay date={new Date(event.datetime)} />
									</Card.Subtitle>
									<Card.Text>
										<div className='mb-3'>{event.description}</div>
										<div className='mb-3'>
											<strong>Público:</strong>{' '}
											{translateEnumValue('EventTarget', event.target)}
										</div>
										<div className='mb-3'>
											<strong>Lugar:</strong> {event.site}
										</div>
									</Card.Text>
									<div className='d-flex justify-content-center align-items-center mt-4 mb-5'>
										<Button
											variant='danger'
											onClick={() => setIsDetailedShowing(false)}
											className='me-4 flex-grow-2'
										>
											Atrás
										</Button>
										{!myEvent ? (
											<Button
												variant='primary'
												onClick={() => handleBookEvent(event.id)}
												className='flex-grow-2'
											>
												Reservar cupo
											</Button>
										) : (
											''
										)}
									</div>
								</Col>
								<Col md={4} className='d-flex align-items-center'>
									<Card.Img variant='top' src={event.img} />
								</Col>
							</Row>
							<PopAlert
								message={message}
								setMessage={setMessage}
								option={option}
							/>
						</Card.Body>
						<Card.Footer className='text-center'>
							{translateEnumValue('EventModality', event.modality)}
						</Card.Footer>
					</Card>
					<Comments event={event} />
				</Col>
			</Row>
		</Container>
	);
};

export default EventDetailed;
