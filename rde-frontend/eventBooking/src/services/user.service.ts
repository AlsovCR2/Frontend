import { AuthenticationRequest } from '../types/AuthenticationRequest';
import { RegisterRequest } from '../pages/Register/types/RegisterRequest';
import { doPost } from './http.service';

export const registerUser = async (user: RegisterRequest): Promise<String> => {
	const response = await doPost<RegisterRequest, String>(
		user,
		'/api/public/auth/register',
	);

	return response;
};

interface LoginResponse {
	token: string;
}

export const login = async (
	user: AuthenticationRequest,
): Promise<LoginResponse> => {
	try {
		const userToken = await doPost<AuthenticationRequest, LoginResponse>(
			user,
			'/api/public/auth/login',
		);
		localStorage.setItem('token', userToken.token);
		return userToken;
	} catch (error: any) {
		if (error.response && error.response.data && error.response.data.message) {
			throw new Error(error.response.data.message);
		} else {
			throw new Error(
				'Error desconocido al intentar iniciar sesión como usuario.',
			);
		}
	}
};

export const loginAdmin = async (
	user: AuthenticationRequest,
): Promise<LoginResponse> => {
	try {
		const adminToken = await doPost<AuthenticationRequest, LoginResponse>(
			user,
			'/api/public/auth/admin/login',
		);
		localStorage.setItem('token', adminToken.token);
		return adminToken;
	} catch (error: any) {
		if (error.response && error.response.data && error.response.data.message) {
			throw new Error(error.response.data.message);
		} else {
			throw new Error(
				'Error desconocido al intentar iniciar sesión como administrador.',
			);
		}
	}
};
