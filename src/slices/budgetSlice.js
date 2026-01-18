import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = process.env.NODE_ENV === 'development' 
  ? 'http://localhost:5000/api/budget'
  : 'https://weddingwise-mern-backend.onrender.com/api/budget';

const getHeaders = () => ({
  headers: { 'x-auth-token': localStorage.getItem('token') }
});

export const fetchBudgets = createAsyncThunk('budget/fetchAll', async () => {
  const res = await axios.get(API_URL, getHeaders());
  return res.data;
});

export const addBudget = createAsyncThunk('budget/add', async (data) => {
  const res = await axios.post(API_URL, data, getHeaders());
  return res.data;
});

export const deleteBudget = createAsyncThunk('budget/delete', async (id) => {
  await axios.delete(`${API_URL}/${id}`, getHeaders());
  return id;
});

const budgetSlice = createSlice({
  name: 'budget',
  initialState: { items: [], loading: false },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBudgets.fulfilled, (state, action) => { state.items = action.payload; })
      .addCase(addBudget.fulfilled, (state, action) => { state.items.push(action.payload); })
      .addCase(deleteBudget.fulfilled, (state, action) => {
        state.items = state.items.filter(i => i._id !== action.payload);
      });
  }
});

export default budgetSlice.reducer;
