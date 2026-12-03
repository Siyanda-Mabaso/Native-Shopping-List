
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ShoppingItem } from "../types/ShoppingItem";

const SHOPPING_LIST_KEY = "shopping_list";

// Save shopping items
export const saveShoppingItems = async (
  items: ShoppingItem[]
): Promise<void> => {
  try {
    await AsyncStorage.setItem(
      SHOPPING_LIST_KEY,
      JSON.stringify(items)
    );
  } catch (error) {
    console.error("Error saving shopping list:", error);
    throw error;
  }
};

// Load shopping items
export const loadShoppingItems = async (): Promise<ShoppingItem[]> => {
  try {
    const savedItems = await AsyncStorage.getItem(SHOPPING_LIST_KEY);

    return savedItems ? JSON.parse(savedItems) : [];
  } catch (error) {
    console.error("Error loading shopping list:", error);
    throw error;
  }
};
