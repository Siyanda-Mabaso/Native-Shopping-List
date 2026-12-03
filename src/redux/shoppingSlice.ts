
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ShoppingItem } from "../types/ShoppingItem";

interface ShoppingState {
  items: ShoppingItem[];
}

const initialState: ShoppingState = {
  items: [],
};

const shoppingSlice = createSlice({
  name: "shopping",
  initialState,
  reducers: {
    // Add a new shopping item
    addItem: (state, action: PayloadAction<ShoppingItem>) => {
      state.items.push(action.payload);
    },

    // Edit an existing shopping item
    editItem: (state, action: PayloadAction<ShoppingItem>) => {
      const index = state.items.findIndex(
        (item) => item.id === action.payload.id
      );

      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },

    // Delete a shopping item
    deleteItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    // Mark an item as purchased or not purchased
    togglePurchased: (state, action: PayloadAction<string>) => {
        const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item) {
        item.purchased = !item.purchased;
      }
    },

    // Load saved shopping items
    setItems: (state, action: PayloadAction<ShoppingItem[]>) => {
      state.items = action.payload;
    },
  },
});

export const { 
  addItem,
  editItem,
  deleteItem,
  togglePurchased,
  setItems,
} = shoppingSlice.actions;

export default shoppingSlice.reducer;
  