import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = process.env.NODE_ENV === 'development' 
  ? 'http://localhost:5000/api/events'
  : 'https://weddingwise-mern-backend.onrender.com/api/events';

const getHeaders = () => ({
  headers: { 'x-auth-token': localStorage.getItem('token') }
});

export const fetchEvents = createAsyncThunk('events/fetchAll', async () => {
  const res = await axios.get(API_URL, getHeaders());
  return res.data;
});

export const addEvent = createAsyncThunk('events/add', async (eventData) => {
  const res = await axios.post(API_URL, eventData, getHeaders());
  return res.data;
});

export const updateEvent = createAsyncThunk('events/update', async ({ id, data }) => {
  const res = await axios.put(`${API_URL}/${id}`, data, getHeaders());
  return res.data;
});

export const deleteEvent = createAsyncThunk('events/delete', async (id) => {
  await axios.delete(`${API_URL}/${id}`, getHeaders());
  return id;
});

const eventSlice = createSlice({
  name: 'events',
  initialState: { items: [], loading: false },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEvents.pending, (state) => { state.loading = true; })
      .addCase(fetchEvents.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(addEvent.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateEvent.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item._id === action.payload._id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(deleteEvent.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item._id !== action.payload);
      });
  }
});

export default eventSlice.reducer;
