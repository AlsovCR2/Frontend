import { jwtDecode, JwtPayload } from 'jwt-decode';

interface MyJwtPayload extends JwtPayload {
	id: string;
	username: string;
	role: string;
}

export const decodeToken = (token: string): MyJwtPayload | null => {
	try {
		const decoded = jwtDecode<MyJwtPayload>(token);
		return decoded;
	} catch (error) {
		throw error;
	}
};
