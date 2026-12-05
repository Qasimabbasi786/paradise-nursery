import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

const resolveItemName = (payload) =>
  typeof payload === 'string' ? payload : payload?.name;

export const CartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const { name, image, cost, description } = action.payload;
      const existingItem = state.items.find((item) => item.name === name);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          name,
          image,
          cost,
          description,
          quantity: 1,
        });
      }
    },
    removeItem: (state, action) => {
      const targetName = resolveItemName(action.payload);
      state.items = state.items.filter((item) => item.name !== targetName);
    },
    updateQuantity: (state, action) => {
      const { name, quantity } = action.payload;
      const itemToUpdate = state.items.find((item) => item.name === name);
      if (!itemToUpdate) return;

      if (quantity <= 0) {
        state.items = state.items.filter((item) => item.name !== name);
      } else {
        itemToUpdate.quantity = quantity;
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

const cartReducer = CartSlice.reducer;
export default cartReducer;
