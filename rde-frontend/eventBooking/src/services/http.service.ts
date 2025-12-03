import axios, { AxiosResponse, AxiosInstance } from 'axios';

const apiInstance: AxiosInstance = axios.create({
	baseURL: 'http://localhost:8080',
});

export const doGet = async <R>(path: string): Promise<R> => {
	try {
		const response: AxiosResponse<R> = await apiInstance.get(path);
		return response.data;
	} catch (error: any) {
		return error.response.data.message;
	}
};

export const doPost = async <I, R>(payload: I, path: string): Promise<R> => {
	try {
		const response: AxiosResponse<R, I> = await apiInstance.post(path, payload);
		return response.data;
	} catch (error: any) {
		return error.response.data.message;
	}
};

export const doPut = async <I, R>(payload: I, path: string) => {
	try {
		const response: AxiosResponse<R, I> = await apiInstance.put(path, payload);
		return response.data;
	} catch (error: any) {
		return error.response.data.message;
	}
};

export const doDelete = async <R>(path: string): Promise<R> => {
	try {
		const response: AxiosResponse<R> = await apiInstance.delete(path);
		return response.data;
	} catch (error: any) {
		return error.response.data.message;
	}
};
