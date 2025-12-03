import { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginAdmin } from '../../../services/user.service';
import { AuthenticationRequest } from '../../../types/AuthenticationRequest';
import { decodeToken } from '../../../utils/jwtUtils';

const useHandleSubmit = (fields: any, setMessage: any, setOption: any) => {
	const navigate = useNavigate();
	const { email, password } = fields;

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		if (!email || !password) {
			setMessage('Ingrese un correo y contraseña válidos');
			setOption(0);
			return;
		}

		const user: AuthenticationRequest = {
			email: email,
			password: password,
		};

		try {
			const response = await loginAdmin(user);

			if (!response.token) {
				setMessage('Usuario o contraseña incorrectos');
				setOption(0);
				return;
			}

			const decodedT = decodeToken(response.token);
			if (decodedT?.role === 'ADMIN') {
				navigate('/AdminHome');
			} else if (decodedT?.role === 'USER') {
				navigate('/Home');
			} else {
				setMessage('Ingrese un correo y contraseña válidos');
				setOption(0);
			}
		} catch (error: any) {
			setMessage(
				error.message ||
					'Error desconocido al intentar iniciar sesión como administrador.',
			);
			setOption(0);
		}
	};

	return { handleSubmit };
};

export default useHandleSubmit;
