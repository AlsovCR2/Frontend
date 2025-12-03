export type User = {
	id: string;
	name: string;
	birth: Date;
	studentId: string;
	email: string;
};

export type UserResponse = {
	usersModelList: User[];
};
