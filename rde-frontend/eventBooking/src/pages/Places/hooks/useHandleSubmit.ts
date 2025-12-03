import { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { RegisterPlaceRequest } from '../../Places/types/Place';
import { registerPlace } from '../../../services/events.service';
import useValidation from './useValidation';

const useHandleSubmit = (fields: any, setMessage: any, setOption: any) => {
	const navigate = useNavigate();
	const { validateForm } = useValidation();
	const { site, capacity, campusId } = fields;

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		if (!validateForm(site, capacity, campusId)) {
			setMessage('Por favor complete todos los campos.');
			setOption(0);
			return;
		}

		const place: RegisterPlaceRequest = {
			site,
			capacity,
			campus_id: campusId,
		};

		try {
			const response = await registerPlace(place);
			if (response === 'OK') {
				navigate('/AdminHome');
			}
		} catch (error) {
			setMessage(String(error));
			setOption(0);
		}
	};

	return { handleSubmit };
};

export default useHandleSubmit;
