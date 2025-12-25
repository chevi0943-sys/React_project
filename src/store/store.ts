import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import ticketsReducer from './ticketsSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    tickets: ticketsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
