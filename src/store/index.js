import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../slices/authSlice';
import eventReducer from '../slices/eventSlice';
import vendorReducer from '../slices/vendorSlice';
import budgetReducer from '../slices/budgetSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    events: eventReducer,
    vendors: vendorReducer,
    budget: budgetReducer
  },
});
