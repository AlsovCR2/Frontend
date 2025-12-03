import { FormEvent, useState } from 'react';
import { Card, CardBody, Container, Form, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

import { CreateEventRequest } from './types/CreateEventRequest';
import { createEventService } from '../../services/events.service';
import PublicNavBar from '../../components/PublicNavBar';
import { decodeToken } from '../../utils/jwtUtils';

import { EventCategory, EventTarget, EventModality } from './constants';
import { useEventFormHandlers } from './hooks/useEventFormHandlers';

import DisplayPlace from '../../components/DisplayPlaces';
import PopAlert from '../../components/PopAlert';
import { translateEnumValue } from '../../utils/translate';
import DisplayHeadquarters from '../../components/DisplayHeadquarters';
import DisplayCampus from '../../components/DisplayCampus';
import { formatDateTime } from '../../utils/formatDate';

const CreateEvent = () => {
	const {
		name,
		description,
		eventDate,
		mainImage,
		capacity,
		transport,
		category,
		target,
		modality,
		selectedPlaceId,
		selectedHeadquarterId,
		selectedCampusId,
		error,
		setError,
		setSelectedPlaceId,
		setSelectedHeadquarterId,
		setSelectedCampusId,
		setCapacityFromPlace,
		handleNameChange,
		handleDescriptionChange,
		handleEventDateChange,
		handleMainImageChange,
		handleCapacityChange,
		handleTransportChange,
		handleCategoryChange,
		handleTargetChange,
		handleModalityChange,
		validateForm,
	} = useEventFormHandlers();

	const navigate = useNavigate();
	const [message, setMessage] = useState('');
	const [option, setOption] = useState(0);

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		if (!validateForm()) {
			setMessage(error);
			setOption(0);
			return;
		}

		let user_identifier;
		const user_token = localStorage.getItem('token') || '';
		try {
			const decodedT = decodeToken(user_token);
			user_identifier = decodedT?.id;
		} catch (error) {
			setMessage(`Error al obtener el token: ${error.message}`);
			setOption(0);
			return;
		}

		const event: CreateEventRequest = {
			name: name,
			description: description,
			datetime: formatDateTime(eventDate),
			img: mainImage,
			capacity: capacity,
			availability: capacity,
			status: 'ACTIVE',
			category: category,
			target: target,
			modality: modality,
			user_id: user_identifier || '',
			place_id: selectedPlaceId,
		};

		try {
			const response = await createEventService(event);
			if (response === 'Ok') {
				setMessage('Se ha creado tu evento con éxito');
				setOption(1);
				navigate('/Home');
			} else {
				setMessage('Error al crear el evento. Verifique la información.');
				setOption(0);
			}
		} catch (error) {
			setMessage(`Error al crear el evento: ${error.message}`);
			setOption(0);
		}
	};

	return (
		<>
			<PublicNavBar />
			<Container>
				<Row>
					<Col md={{ span: 6, offset: 3 }}>
						<Card className='shadow-lg my-5'>
							<CardBody
								className='p-lg-4'
								style={{ backgroundColor: '#DCF2FF' }}
							>
								<Form onSubmit={handleSubmit}>
									<div className='d-flex w-100 justify-content-center'>
										<h2 style={{ fontSize: '35px', color: '#005DA4' }}>¡Cree su Evento!</h2>
									</div>
									<div className='mb-3'>
										<label htmlFor='Name'>Nombre</label>
										<input
											type='text'
											className='form-control'
											value={name}
											onChange={handleNameChange}
											id='Name'
											aria-describedby='nameHelp'
											placeholder='Nombre de evento'
										/>
									</div>
									<div className='mb-3'>
										<label htmlFor='description'>Descripción del evento</label>
										<textarea
											className='form-control'
											value={description}
											onChange={handleDescriptionChange}
											id='description'
											aria-describedby='descriptionHelp'
											placeholder='Descripción del evento'
										/>
									</div>
									<div className='mb-3'>
										<label htmlFor='date'>Fecha y hora del evento</label>
										<input
											type='datetime-local'
											className='form-control'
											value={eventDate}
											onChange={handleEventDateChange}
											id='date'
											placeholder='Fecha y hora del evento'
										/>
									</div>
									<div className='mb-3'>
										<label htmlFor='mainImage'>
											Link de la imagen Principal del evento
										</label>
										<input
											type='text'
											className='form-control'
											value={mainImage}
											onChange={handleMainImageChange}
											id='mainImage'
										/>
									</div>
									<div className='mb-3'>
										<label htmlFor='capacity'>Capacidad</label>
										<input
											type='number'
											className='form-control'
											value={capacity}
											onChange={handleCapacityChange}
											id='capacity'
											placeholder='Capacidad del evento'
										/>
									</div>
									<div className='mb-3'>
										<label htmlFor='category'>Categoría</label>
										<select
											className='form-control'
											value={category}
											onChange={handleCategoryChange}
											id='category'
										>
											<option value={EventCategory.Festival}>
												{translateEnumValue(
													'EventCategory',
													EventCategory.Festival,
												)}
											</option>
											<option value={EventCategory.Library}>
												{translateEnumValue(
													'EventCategory',
													EventCategory.Library,
												)}
											</option>
											<option value={EventCategory.Sport}>
												{translateEnumValue(
													'EventCategory',
													EventCategory.Sport,
												)}
											</option>
											<option value={EventCategory.Conference}>
												{translateEnumValue(
													'EventCategory',
													EventCategory.Conference,
												)}
											</option>
											<option value={EventCategory.Workshop}>
												{translateEnumValue(
													'EventCategory',
													EventCategory.Workshop,
												)}
											</option>
										</select>
									</div>
									<div className='mb-3'>
										<label htmlFor='target'>Público Objetivo</label>
										<select
											className='form-control'
											value={target}
											onChange={handleTargetChange}
											id='target'
										>
											<option value={EventTarget.General}>
												{translateEnumValue('EventTarget', EventTarget.General)}
											</option>
											<option value={EventTarget.Adult}>
												{translateEnumValue('EventTarget', EventTarget.Adult)}
											</option>
										</select>
									</div>
									<div className='mb-3'>
										<label htmlFor='modality'>Modalidad</label>
										<select
											className='form-control'
											value={modality}
											onChange={handleModalityChange}
											id='modality'
										>
											<option value={EventModality.Virtual}>
												{translateEnumValue(
													'EventModality',
													EventModality.Virtual,
												)}
											</option>
											<option value={EventModality.Onsite}>
												{translateEnumValue(
													'EventModality',
													EventModality.Onsite,
												)}
											</option>
										</select>
									</div>
									<div className='d-flex justify-content-center align-items-center mt-1 mb-2'>
										<div className='me-1'>
											<DisplayHeadquarters
												setHeadquarter={setSelectedHeadquarterId}
											/>
										</div>
										<div className='me-1'>
											<DisplayCampus
												setCampus={setSelectedCampusId}
												selectedHeadquarter={selectedHeadquarterId}
											/>
										</div>
										<div className='mt-4 mb-4'>
											<DisplayPlace
												setPlace={setSelectedPlaceId}
												selectedCampus={selectedCampusId}
												setCapacity={setCapacityFromPlace}
											/>
										</div>
									</div>
									{/* 
                                    <div className="mt-4 mb-4 form-check">
                                        <input type="checkbox" className="form-check-input" checked={transport} onChange={handleTransportChange}
                                            id="transport" />
                                        <label className="form-check-label" htmlFor="transport">¿Transporte Disponible?</label>
                                    </div> 
                                    */}
									<div className='text-center'>
										<button
											className='btn px-5 mb-2 w-100'
											style={{
												backgroundColor: '#005DA4',
												color: '#F9F6EE',
												fontSize: '18px',
											}}
										>
											Crear
										</button>
									</div>
								</Form>
							</CardBody>
						</Card>
					</Col>
				</Row>
			</Container>
			<PopAlert message={message} setMessage={setMessage} option={option} />
		</>
	);
};

export default CreateEvent;
