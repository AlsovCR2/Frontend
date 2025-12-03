import React, { useState, useEffect } from 'react';
import { Button, Form, Modal } from 'react-bootstrap';
import DisplayStatus from '../../components/DisplayStatus';
import DisplayCategory from '../../components/DisplayCategory';
import DisplayTarget from '../../components/DisplayTarget';
import {
	EventStatus,
	EventCategory,
	EventTarget,
} from '../CreateEvent/constants';
import { Event, EditedEvent } from './types/Event';

const EditEventModal = ({
	show,
	handleClose,
	handleConfirm,
	event,
}: {
	show: boolean;
	handleClose: () => void;
	handleConfirm: (updatedEvent: EditedEvent) => void;
	event: Event;
}) => {
	const [eventData, setEventData] = useState<EditedEvent>({
		...event,
		datetime: new Date(event.datetime).toISOString().slice(0, 16),
	});

	useEffect(() => {
		setEventData({
			...event,
			datetime: new Date(event.datetime).toISOString().slice(0, 16),
		});
	}, [event]);

	const handleInputChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
	) => {
		const { id, value } = e.target;
		setEventData(prevState => ({
			...prevState,
			[id]: value,
		}));
	};

	const handleStatusChange = (status: string) => {
		setEventData(prevState => ({
			...prevState,
			status: status as EventStatus,
		}));
	};

	const handleCategoryChange = (category: string) => {
		setEventData(prevState => ({
			...prevState,
			category: category as EventCategory,
		}));
	};

	const handleTargetChange = (target: string) => {
		setEventData(prevState => ({
			...prevState,
			target: target as EventTarget,
		}));
	};

	const handleConfirmUpdate = () => {
		handleConfirm({
			...eventData,
			datetime: new Date(eventData.datetime).toISOString(),
		});
	};

	return (
		<Modal show={show} onHide={handleClose}>
			<Modal.Header closeButton>
				<Modal.Title>Editando evento: {event.name}</Modal.Title>
			</Modal.Header>
			<Modal.Body>
				<Form>
					<Form.Group className='mb-3' controlId='name'>
						<Form.Label>Nombre:</Form.Label>
						<Form.Control
							type='text'
							placeholder='Nombre del evento'
							value={eventData.name}
							onChange={handleInputChange}
						/>
					</Form.Group>
					<Form.Group className='mb-3' controlId='description'>
						<Form.Label>Descripción:</Form.Label>
						<Form.Control
							as='textarea'
							rows={3}
							placeholder='Descripción ...'
							value={eventData.description}
							onChange={handleInputChange}
						/>
					</Form.Group>
					<Form.Group className='mb-3' controlId='datetime'>
						<Form.Label>Fecha:</Form.Label>
						<Form.Control
							type='datetime-local'
							placeholder='Fecha...'
							value={eventData.datetime}
							onChange={handleInputChange}
						/>
					</Form.Group>
					<Form.Group className='mb-3' controlId='capacity'>
						<Form.Label>Capacidad:</Form.Label>
						<Form.Control
							type='number'
							min={1}
							placeholder='Capacidad ...'
							value={eventData.capacity}
							onChange={handleInputChange}
						/>
					</Form.Group>
					<Form.Group className='mb-3' controlId='status'>
						<Form.Label>Estado:</Form.Label>
						<DisplayStatus setStatus={handleStatusChange} />
					</Form.Group>
					<Form.Group className='mb-3' controlId='category'>
						<Form.Label>Categoría:</Form.Label>
						<DisplayCategory setCategory={handleCategoryChange} />
					</Form.Group>
					<Form.Group className='mb-3' controlId='target'>
						<Form.Label>Público:</Form.Label>
						<DisplayTarget setTarget={handleTargetChange} />
					</Form.Group>
				</Form>
			</Modal.Body>
			<Modal.Footer>
				<Button variant='secondary' onClick={handleClose}>
					Cancelar
				</Button>
				<Button variant='primary' onClick={handleConfirmUpdate}>
					Confirmar
				</Button>
			</Modal.Footer>
		</Modal>
	);
};

export default EditEventModal;
