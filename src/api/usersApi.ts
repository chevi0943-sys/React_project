import axiosInstance from './axiosInstance';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface UserData {
  name: string;
  email: string;
  password?: string;
  role?: string;
}

export const getAllUsers = async (): Promise<User[]> => {
  const response = await axiosInstance.get<User[]>('/users');
  return response.data;
};

export const createUser = async (userData: UserData): Promise<User> => {
  const response = await axiosInstance.post<User>('/users', userData);
  return response.data;
};
