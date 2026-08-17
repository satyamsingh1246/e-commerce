import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  carts: [],
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    loadcart: (state, action) => {
      state.carts = action.payload
    },
    clearcart: (state) => {
      state.carts = []
    },
  },
})

export default cartSlice.reducer

export const { loadcart, clearcart } = cartSlice.actions
