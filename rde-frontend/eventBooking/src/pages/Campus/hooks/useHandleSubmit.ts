import { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { RegisterCampusRequest } from '../types/Campus';
import { registerCampus } from '../../../services/events.service';

const useHandleSubmit = (fields: any, validateForm: any) => {
	const navigate = useNavigate();
	const { name, location, headquarterId, setMessage, setOption } = fields;

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		if (!validateForm()) {
			return;
		}

		const campus: RegisterCampusRequest = {
			name: name,
			location: location,
			headquarters: headquarterId!,
		};

		try {
			const response = await registerCampus(campus);

			if (response === 'OK') {
				navigate('/AdminHome');
			} else {
				setMessage('Campus no válido o ya existente');
				setOption(0);
			}
		} catch (error) {
			setMessage('Error al registrar el campus');
			setOption(0);
		}
	};

	return { handleSubmit };
};

export default useHandleSubmit;
