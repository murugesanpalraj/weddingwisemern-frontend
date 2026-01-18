import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = process.env.NODE_ENV === 'development' 
  ? 'http://localhost:5000/api/vendors'
  : 'https://weddingwise-mern-backend.onrender.com/api/vendors';

const getHeaders = () => ({
  headers: { 'x-auth-token': localStorage.getItem('token') }
});

export const fetchVendors = createAsyncThunk('vendors/fetchAll', async (filters = {}) => {
  const { category, location } = filters;
  const params = new URLSearchParams();
  if (category) params.append('category', category);
  if (location) params.append('location', location);
  
  const res = await axios.get(`${API_URL}?${params.toString()}`);
  return res.data;
});

export const addVendor = createAsyncThunk('vendors/add', async (vendorData) => {
  const res = await axios.post(API_URL, vendorData, getHeaders());
  return res.data;
});

export const updateVendor = createAsyncThunk('vendors/update', async ({ id, data }) => {
  const res = await axios.put(`${API_URL}/${id}`, data, getHeaders());
  return res.data;
});

export const deleteVendor = createAsyncThunk('vendors/delete', async (id) => {
  await axios.delete(`${API_URL}/${id}`, getHeaders());
  return id;
});

const vendorSlice = createSlice({
  name: 'vendors',
  initialState: { items: [], loading: false },
  extraReducers: (builder) => {
    builder
      .addCase(fetchVendors.pending, (state) => { state.loading = true; })
      .addCase(fetchVendors.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(addVendor.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateVendor.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item._id === action.payload._id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(deleteVendor.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item._id !== action.payload);
      });
  }
});

export default vendorSlice.reducer;
