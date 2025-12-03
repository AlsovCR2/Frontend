import { FormEvent } from 'react';
import { RegisterAdminRequest } from '../types/RegisterAdminRequest';
import { registerAdmin } from '../../../services/admin.service';
import { useNavigate } from 'react-router-dom';
import useValidation from './useValidation';

const useHandleSubmit = (
	fields: any,
	setMessage: any,
	setOption: any,
	setLoading: any,
) => {
	const { name, emailAddress, phone, birthdate, password, repeatPassword } =
		fields;
	const navigate = useNavigate();
	const { isValidEmail, isValidPhoneNumber, isValidPassword } = useValidation();

	const validateForm = () => {
		const formValid =
			name && emailAddress && phone && birthdate && password && repeatPassword;

		if (!formValid) {
			setMessage('Por favor complete todos los campos.');
			setOption(0);
			return false;
		}

		const passwordsMatch = password === repeatPassword;
		if (!passwordsMatch) {
			setMessage('Las contraseñas no coinciden.');
			setOption(0);
			return false;
		}

		const emailValid = isValidEmail(emailAddress);
		if (!emailValid) {
			setMessage('El correo electrónico no es válido.');
			setOption(0);
			return false;
		}

		const phoneValid = isValidPhoneNumber(phone);
		if (!phoneValid) {
			setMessage(
				'El número de teléfono debe contener exactamente 8 dígitos numéricos.',
			);
			setOption(0);
			return false;
		}

		const passwordValid = isValidPassword(password);
		if (!passwordValid) {
			setMessage(
				'La contraseña debe contener al menos 8 caracteres, una mayúscula, una minuscula, un símbolo y un número.',
			);
			setOption(0);
			return false;
		}

		return true;
	};

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		if (!validateForm()) {
			return;
		}

		setLoading(true);

		const admin: RegisterAdminRequest = {
			email: emailAddress,
			name: name,
			password: password,
			birth: birthdate,
			phone: phone,
		};

		const response = await registerAdmin(admin);
		if (response === 'OK') {
			navigate('/AdminHome');
		} else {
			setMessage(response);
			setOption(0);
		}

		setLoading(false);
	};

	return { handleSubmit };
};

export default useHandleSubmit;
