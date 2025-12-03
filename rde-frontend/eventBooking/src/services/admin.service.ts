import { User, UserResponse } from '../pages/Admin/types/UserResponse';
import { RegisterAdminRequest } from '../pages/RegisterAdmin/types/RegisterAdminRequest';
import { doDelete, doGet, doPost } from './http.service';

export const registerAdmin = async (
	admin: RegisterAdminRequest,
): Promise<string> => {
	const response = await doPost<RegisterAdminRequest, string>(
		admin,
		'/api/public/auth/admin/register',
	);
	return response;
};

export const getUsers = async (): Promise<User[]> => {
	const data = await doGet<UserResponse>('/api/public/auth/users/getUsers');
	return data.usersModelList;
};

export const deleteUser = async (
	adminId: string,
	userId: string,
): Promise<void> => {
	await doDelete(`/api/public/auth/delete/${adminId}/${userId}`);
};
