import React, { useEffect, useState, useContext } from 'react';
import {
	Row,
	Col,
	Card,
	Container,
	Button,
	Modal,
	Form,
} from 'react-bootstrap';
import { EventWithApproval, Status } from './types/EventWithApproval';
import {
	fetchEventsWithApprovals,
	updateEventApproval,
} from '../../services/events.service';
import PopAlert from '../../components/PopAlert';
import { SearchContext } from '../../App';
import { translateEnumValue } from '../../utils/translate';

const EventsApproval = () => {
	const [events, setEvents] = useState<EventWithApproval[]>([]);
	const [show, setShow] = useState(false);
	const [reason, setReason] = useState('');
	const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
	const [message, setMessage] = useState('');
	const [option, setOption] = useState(0);
	const { searchTerm, searchDate } = useContext(SearchContext);

	const handleClose = () => setShow(false);
	const handleShow = (id: string) => {
		setSelectedEventId(id);
		setShow(true);
	};

	useEffect(() => {
		const fetchData = async () => {
			try {
				const data = await fetchEventsWithApprovals();
				const filteredEvents = data.filter(
					event =>
						event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
						event.description.toLowerCase().includes(searchTerm.toLowerCase()),
				);

				const selectedDate = searchDate ? new Date(searchDate) : null;
				const filteredByDate = filteredEvents.filter(event => {
					const eventDate = new Date(event.datetime);
					const eventDateWithoutTime = new Date(
						eventDate.getFullYear(),
						eventDate.getMonth(),
						eventDate.getDate(),
					);
					return (
						!selectedDate ||
						eventDateWithoutTime.getTime() === selectedDate.getTime()
					);
				});

				setEvents(filteredByDate);
			} catch (error) {}
		};
		fetchData();
	}, [searchTerm, searchDate]);

	const handleApprove = async (id: string) => {
		const event = events.find(event => event.id === id);
		if (event) {
			try {
				await updateEventApproval(id, event.adminId, Status.APPROVED, '');
				setEvents(
					events.map(event =>
						event.id === id
							? { ...event, approvalStatus: Status.APPROVED }
							: event,
					),
				);
				setEvents(await fetchEventsWithApprovals());
				setMessage('Evento Aprobado con éxito');
				setOption(1);
			} catch (error) {
				setMessage(String(error));
				setOption(0);
			}
		}
	};

	const handleReject = async () => {
		if (selectedEventId) {
			const event = events.find(event => event.id === selectedEventId);
			if (event) {
				try {
					await updateEventApproval(
						selectedEventId,
						event.adminId,
						Status.REJECTED,
						reason,
					);
					setEvents(
						events.map(event =>
							event.id === selectedEventId
								? { ...event, approvalStatus: Status.REJECTED }
								: event,
						),
					);
					setShow(false);
					setEvents(await fetchEventsWithApprovals());
					setMessage('Evento rechazado con éxito');
					setOption(1);
				} catch (error) {
					setMessage(String(error));
					setOption(0);
				}
			}
		}
	};

	const formatDate = (dateString: string) => {
		const options: Intl.DateTimeFormatOptions = {
			weekday: 'short',
			year: 'numeric',
			month: 'short',
			day: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
		};
		return new Date(dateString).toLocaleDateString(undefined, options);
	};

	return (
		<Container>
			{events.length === 0 ? (
				searchTerm==""  && searchDate == null?
				<h2>No hay eventos pendientes de revisión 😀</h2>:<h2>No hay resultados para: {searchTerm}  {searchDate?.slice(0,10)}</h2>
			) : (
				<Row>
					{events.map(event => (
						<Col key={event.id} xs={12} sm={6} md={4} lg={3} className='mb-4'>
							<Card className='shadow-lg event-card'>
								<Card.Img
									variant='top'
									src={event.img}
									className='event-card-img'
								/>
								<Card.Body>
									<Card.Title className='fs-5'>{event.name}</Card.Title>
									<Card.Text className='fs-5'>{event.description}</Card.Text>
									<Card.Text className='mt-2 mb-2'>
										<h5>{formatDate(String(event.datetime))}</h5>
									</Card.Text>
									<Card.Text className='mt-2 mb-2'>
										<h5>
											<strong>Capacidad:</strong> {event.capacity}
										</h5>
									</Card.Text>
									<Card.Text className='mt-2 mb-2'>
										<h5>
											<strong>Categoría:</strong>{' '}
											{translateEnumValue('EventCategory', event.category)}
										</h5>
									</Card.Text>

									{event.approvalStatus === Status.PENDING && (
										<>
											<div className='d-flex justify-content-center align-items-center mt-3'>
												<Button
													variant='danger'
													onClick={() => handleShow(event.id)}
													className='me-4 flex-grow-2'
												>
													Rechazar
												</Button>
												<Button
													variant='success'
													onClick={() => handleApprove(event.id)}
													className='flex-grow-2'
												>
													Aprobar
												</Button>
											</div>
										</>
									)}
								</Card.Body>
							</Card>
						</Col>
					))}
				</Row>
			)}
			<PopAlert message={message} setMessage={setMessage} option={option} />
			<Modal
				show={show}
				onHide={handleClose}
				backdrop='static'
				keyboard={false}
			>
				<Modal.Header closeButton>
					<Modal.Title>Rechazo de evento</Modal.Title>
				</Modal.Header>
				<Modal.Body>
					<Form>
						<Form.Group className='mb-3' controlId='reason'>
							<Form.Label>Razón del rechazo:</Form.Label>
							<Form.Control
								as='textarea'
								placeholder='Especifica la razón del rechazo del evento'
								rows={2}
								value={reason}
								onChange={e => setReason(e.target.value)}
							/>
						</Form.Group>
					</Form>
				</Modal.Body>
				<Modal.Footer>
					<Button variant='secondary' onClick={handleClose}>
						Cancelar
					</Button>
					<Button variant='primary' onClick={handleReject}>
						Rechazar
					</Button>
				</Modal.Footer>
			</Modal>
		</Container>
	);
};

export default EventsApproval;
