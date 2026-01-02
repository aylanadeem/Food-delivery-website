import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
 AddItem: (state, action) => {
  const item = action.payload;
  const existingItem = state.find((i) => i.id === item.id);

  if (existingItem) {
    if (existingItem.qty === 0) {
      return;
    } else {
      existingItem.qty += 1;
    }
  } else {
    state.push({ ...item, qty: 1 }); 
  }
},
    RemoveItem: (state, action) => {
      return state.filter((item) => item.id !== action.payload);
    },

    DecrementItem: (state, action) => {
  const item = state.find((i) => i.id === action.payload);
  if (item && item.qty > 1) {
    item.qty -= 1;
  }
}

  }
});

export const { AddItem, RemoveItem, DecrementItem } = cartSlice.actions;
export default cartSlice.reducer;
