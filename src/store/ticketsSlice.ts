import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Ticket {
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

interface Comment {
  author_name: string;
  content: string;
  created_at: string;
}

interface TicketsState {
  list: Ticket[];
  currentTicket: Ticket | null;
  loading: boolean;
  error: string | null;
}

const initialState: TicketsState = {
  list: [],
  currentTicket: null,
  loading: false,
  error: null,
};

const ticketsSlice = createSlice({
  name: 'tickets',
  initialState,
  reducers: {
    setTickets: (state, action: PayloadAction<Ticket[]>) => {
      state.list = action.payload;
    },
    setCurrentTicket: (state, action: PayloadAction<Ticket | null>) => {
      state.currentTicket = action.payload;
    },
    addTicket: (state, action: PayloadAction<Ticket>) => {
      state.list.push(action.payload);
    },
    updateTicket: (state, action: PayloadAction<Ticket>) => {
      const index = state.list.findIndex(
        (t) => (t._id || t.id) === (action.payload._id || action.payload.id)
      );
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setTickets,
  setCurrentTicket,
  addTicket,
  updateTicket,
  setLoading,
  setError,
} = ticketsSlice.actions;
export default ticketsSlice.reducer;
