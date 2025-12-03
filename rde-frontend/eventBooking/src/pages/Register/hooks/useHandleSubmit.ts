import { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { RegisterRequest } from '../../Register/types/RegisterRequest';
import { registerUser } from '../../../services/user.service';
import useValidation from './useValidation';

const useHandleSubmit = (fields: any, setMessage: any, setOption: any) => {
	const navigate = useNavigate();
	const {
		isValidStudentId,
		isValidEmail,
		isValidPhoneNumber,
		isValidPassword,
		isValidAge
	} = useValidation();
	const {
		name,
		studentid,
		birthdate,
		emailAddress,
		phone,
		address,
		scholarship,
		password,
		repeatPassword,
	} = fields;

	const validateForm = () => {
		if (
			!name ||
			!studentid ||
			!birthdate ||
			!emailAddress ||
			!phone ||
			!address ||
			!scholarship ||
			!password ||
			!repeatPassword
		) {
			setMessage('Por favor complete todos los campos.');
			setOption(0);
			return false;
		}

		if (password !== repeatPassword) {
			setMessage('Las contraseñas no coinciden.');
			setOption(0);
			return false;
		}

		if (!isValidStudentId(studentid)) {
			setMessage(
				'El carnet de estudiante debe tener exactamente 6 caracteres alfanuméricos sin símbolos.',
			);
			setOption(0);
			return false;
		}

		if (!isValidEmail(emailAddress)) {
			setMessage('El correo electrónico debe ser institucional');
			setOption(0);
			return false;
		}

		if (!isValidPhoneNumber(phone)) {
			setMessage(
				'El número de teléfono debe contener exactamente 8 dígitos numéricos.',
			);
			setOption(0);
			return false;
		}

		if (!isValidPassword(password)) {
			setMessage(
				'La contraseña debe contener al menos 8 caracteres, una mayúscula, un símbolo y un número.',
			);
			setOption(0);
			return false;
		}
		if (!isValidAge(birthdate)) {
      setMessage('Debe ser mayor de 16 años para registrarse.');
      setOption(0);
      return false;
    }

		return true;
	};

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		if (!validateForm()) return;

		const parseScholarship = parseInt(scholarship);

		const user: RegisterRequest = {
			email: emailAddress,
			name,
			password,
			birth: birthdate,
			student_id: studentid,
			phone,
			address,
			scholarship: parseScholarship,
		};

		const response = await registerUser(user);
		if (response === 'OK') {
			navigate('/');
		} else {
			setMessage('El usuario ya está registrado');
			setOption(0);
		}
	};

	return { handleSubmit };
};

export default useHandleSubmit;
