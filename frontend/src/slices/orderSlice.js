import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  orders: [],
  loading: false,
  error: null,
};

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    createOrderRequest: (state) => {
      
    }
}});

export const {
  createOrderRequest
} = orderSlice.actions;

export default orderSlice.reducer;