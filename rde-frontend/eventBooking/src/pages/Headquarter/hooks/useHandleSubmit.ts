import { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { RegisterHeadquarterRequest } from '../types/Headquarter';
import { registerHeadquarter } from '../../../services/events.service';

const useHandleSubmit = (fields: any, validateForm: any) => {
	const navigate = useNavigate();
	const { name, location, setMessage, setOption } = fields;

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		if (!validateForm()) {
			return;
		}

		const headquarter: RegisterHeadquarterRequest = {
			name: name,
			location: location,
		};

		try {
			const response = await registerHeadquarter(headquarter);

			if (response === 'OK') {
				navigate('/AdminHome');
			} else {
				setMessage('Sede no válida o ya existente');
				setOption(0);
			}
		} catch (error) {
			setMessage('Error al registrar la sede');
			setOption(0);
		}
	};

	return { handleSubmit };
};

export default useHandleSubmit;
