import axiosInstance from './axiosInstance';

export interface Ticket {
  id: string;
  _id?: string;
  subject: string;
  description: string;
  status_id: string;
  status_name: string;
  priority_id: string;
  priority_name: string;
  created_at: string;
  created_by_name?: string;
  assignee_name?: string;
  comments?: Comment[];
}

export interface Comment {
  author_name: string;
  content: string;
  created_at: string;
}

export const getAllTickets = async (): Promise<Ticket[]> => {
  const response = await axiosInstance.get<Ticket[]>('/tickets');
  return response.data;
};

export const getTicketById = async (id: string): Promise<Ticket> => {
  const response = await axiosInstance.get<Ticket>(`/tickets/${id}`);
  return response.data;
};

export const createTicket = async (
  ticketData: Partial<Ticket>
): Promise<Ticket> => {
  const response = await axiosInstance.post<Ticket>('/tickets', ticketData);
  return response.data;
};

export const updateTicketStatus = async (
  id: string,
  status_id: string
): Promise<Ticket> => {
  const response = await axiosInstance.patch<Ticket>(`/tickets/${id}`, {
    status_id,
  });
  return response.data;
};

export const assignTicket = async (
  id: string,
  assigned_to: string
): Promise<Ticket> => {
  const response = await axiosInstance.patch<Ticket>(`/tickets/${id}`, {
    assigned_to,
  });
  return response.data;
};

export const addComment = async (
  ticketId: string,
  commentData: { content: string }
): Promise<Ticket> => {
  const response = await axiosInstance.post<Ticket>(
    `/tickets/${ticketId}/comments`,
    commentData
  );
  return response.data;
};

export const deleteTicket = async (id: string): Promise<void> => {
  await axiosInstance.delete(`/tickets/${id}`);
};
