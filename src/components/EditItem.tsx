
import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Alert,
} from "react-native";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../redux/store";
import { editItem } from "../redux/shoppingSlice";
import { ShoppingItem } from "../types/ShoppingItem";

interface Props {
  visible: boolean;
  item: ShoppingItem | null;
  onClose: () => void;
}

export default function EditItem({
  visible,
  item,
  onClose,
}: Props) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("1");

  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    if (item) {
      setName(item.name);
      setQuantity(item.quantity.toString());
    }
  }, [item]);

  const handleUpdate = () => {
    if (!item) return;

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

    const updatedItem: ShoppingItem = {
      ...item,
      name: name.trim(),
      quantity: quantityNumber,
    };

    dispatch(editItem(updatedItem));

    Alert.alert("Success", "Item updated successfully!");

    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.heading}>Edit Shopping Item</Text>

          <TextInput
            style={styles.input}
            placeholder="Item name"
            value={name}
            onChangeText={setName}
          />

          <TextInput
            style={styles.input}
            placeholder="Quantity"
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="numeric"
          />

          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.updateButton}
              onPress={handleUpdate}
            >
              <Text style={styles.buttonText}>Update</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={onClose}
            >
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 20,
  },
  container: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 12,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#CCCCCC",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  updateButton: {
    flex: 1,
    backgroundColor: "#2E7D32",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "#757575",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
