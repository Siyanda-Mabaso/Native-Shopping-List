
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../redux/store";
import { addItem } from "../redux/shoppingSlice";
import { ShoppingItem } from "../types/ShoppingItem";

export default function AddItem() {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("1");

  const dispatch = useDispatch<AppDispatch>();

  const handleAddItem = () => {
    if (!name.trim()) {
      Alert.alert("Error", "Please enter an item name.");
      return;
    }

    const quantityNumber = Number(quantity);

    if (
      !Number.isInteger(quantityNumber) ||
      quantityNumber < 1
    ) {
      Alert.alert("Error", "Please enter a valid quantity.");
      return;
    }

    const newItem: ShoppingItem = {
      id: Date.now().toString(),
      name: name.trim(),
      quantity: quantityNumber,
      purchased: false,
    };

    dispatch(addItem(newItem));

    setName("");
    setQuantity("1");

    Alert.alert("Success", "Item added successfully!");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Add Shopping Item</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter item name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Enter quantity"
        value={quantity}
        onChangeText={setQuantity}
        keyboardType="numeric"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleAddItem}
      >
        <Text style={styles.buttonText}>Add Item</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#FFFFFF",
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#333333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#CCCCCC",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#2E7D32",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
