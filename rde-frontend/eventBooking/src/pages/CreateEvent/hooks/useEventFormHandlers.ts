import { useState, ChangeEvent } from 'react';
import { EventCategory, EventTarget, EventModality } from '../constants';

export const useEventFormHandlers = () => {
	const [name, setName] = useState('');
	const [description, setDescription] = useState('');
	const [eventDate, setEventDate] = useState('');
	const [mainImage, setMainImage] = useState('');
	const [capacity, setCapacity] = useState(25);
	const [capacityFromPlace, setCapacityFromPlace] = useState(0);
	const [transport, setTransport] = useState(false);
	const [category, setCategory] = useState<EventCategory>(
		EventCategory.Festival,
	);
	const [target, setTarget] = useState<EventTarget>(EventTarget.General);
	const [modality, setModality] = useState<EventModality>(
		EventModality.Virtual,
	);
	const [selectedPlaceId, setSelectedPlaceId] = useState<string>('');
	const [selectedHeadquarterId, setSelectedHeadquarterId] =
		useState<string>('');
	const [selectedCampusId, setSelectedCampusId] = useState<string>('');
	const [error, setError] = useState('');

	const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
		setName(e.target.value);
	};

	const handleDescriptionChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
		setDescription(e.target.value);
	};

	const handleEventDateChange = (e: ChangeEvent<HTMLInputElement>) => {
		setEventDate(e.target.value);
	};

	const handleMainImageChange = (e: ChangeEvent<HTMLInputElement>) => {
		setMainImage(e.target.value);
	};

	const handleCapacityChange = (e: ChangeEvent<HTMLInputElement>) => {
		setCapacity(parseInt(e.target.value));
	};

	const handleTransportChange = (e: ChangeEvent<HTMLInputElement>) => {
		setTransport(e.target.checked);
	};

	const handleCategoryChange = (e: ChangeEvent<HTMLSelectElement>) => {
		setCategory(e.target.value as EventCategory);
	};

	const handleTargetChange = (e: ChangeEvent<HTMLSelectElement>) => {
		setTarget(e.target.value as EventTarget);
	};

	const handleModalityChange = (e: ChangeEvent<HTMLSelectElement>) => {
		setModality(e.target.value as EventModality);
	};

	const validateForm = () => {
		if (
			!name ||
			!description ||
			!eventDate ||
			!mainImage ||
			!capacity ||
			!category ||
			!target ||
			!modality ||
			!selectedPlaceId
		) {
			setError('Por favor complete todos los campos.');
			return false;
		}
		if (capacity > capacityFromPlace) {
			setError(
				'El lugar escogido no tiene suficiente capacidad para su evento',
			);
			return false;
		}
		return true;
	};

	return {
		name,
		description,
		eventDate,
		mainImage,
		capacity,
		transport,
		category,
		target,
		modality,
		selectedHeadquarterId,
		selectedCampusId,
		selectedPlaceId,
		error,
		setError,
		setSelectedHeadquarterId,
		setSelectedCampusId,
		setSelectedPlaceId,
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
	};
};
