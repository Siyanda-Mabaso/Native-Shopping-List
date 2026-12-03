
import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Alert,
  StyleSheet,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

import type { RootState, AppDispatch } from "../redux/store";
import { setItems } from "../redux/shoppingSlice";

import ShoppingItem from "./ShoppingItem";
import EditItem from "./EditItem";

import type { ShoppingItem as ShoppingItemType } from "../types/ShoppingItem";

import {
  loadShoppingItems,
  saveShoppingItems,
} from "../services/storageService";

export default function ShoppingList() {
  const dispatch = useDispatch<AppDispatch>();

  const items = useSelector(
    (state: RootState) => state.shopping.items
  );

  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedItem, setSelectedItem] =
    useState<ShoppingItemType | null>(null);
  const [isEditVisible, setIsEditVisible] = useState(false);

  // Load items from local storage
  useEffect(() => {
    const loadItems = async () => {
      try {
        const savedItems = await loadShoppingItems();
        dispatch(setItems(savedItems));
      } catch (error) {
        Alert.alert("Error", "Could not load your shopping list.");
      } finally {
        setIsLoaded(true);
      }
    };

    loadItems();
  }, [dispatch]);

  // Save items whenever the list changes
  useEffect(() => {
    if (!isLoaded) return;

    const saveItems = async () => {
      try {
        await saveShoppingItems(items);
      } catch (error) {
        Alert.alert("Error", "Could not save your shopping list.");
      }
    };

    saveItems();
  }, [items, isLoaded]);

  // Open edit modal
  const handleEdit = (item: ShoppingItemType) => {
    setSelectedItem(item);
    setIsEditVisible(true);
  };

  // Close edit modal
  const handleCloseEdit = () => {
    setIsEditVisible(false);
    setSelectedItem(null);
  };

  if (!isLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2E7D32" />
        <Text style={styles.loadingText}>
          Loading your shopping list...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Shopping Items</Text>

      {items.length === 0 ? (
        <Text style={styles.emptyText}>
          Your shopping list is empty. Add your first item!
        </Text>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ShoppingItem
              item={item}
              onEdit={handleEdit}
            />
          )}
          showsVerticalScrollIndicator={false}
        />
      )}

      <EditItem
        visible={isEditVisible}
        item={selectedItem}
        onClose={handleCloseEdit}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 15,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: "#555555",
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginHorizontal: 16,
    marginBottom: 10,
    color: "#333333",
  },
  emptyText: {
    textAlign: "center",
    color: "#777777",
    fontSize: 15,
    marginTop: 30,
    marginHorizontal: 20,
  },
});
