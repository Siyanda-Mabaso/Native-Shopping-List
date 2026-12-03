
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { useDispatch } from "react-redux";
import type { AppDispatch } from "../redux/store";

import {
  togglePurchased,
  deleteItem,
} from "../redux/shoppingSlice";

import type { ShoppingItem as ShoppingItemType } from "../types/ShoppingItem";

interface Props {
  item: ShoppingItemType;
}

export default function ShoppingItem({ item }: Props) {
  const dispatch = useDispatch<AppDispatch>();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.itemInfo}
        onPress={() => dispatch(togglePurchased(item.id))}
      >
        <Text style={styles.checkbox}>
          {item.purchased ? "☑" : "☐"}
        </Text>

        <View>
          <Text
            style={[
              styles.name,
              item.purchased && styles.purchased,
            ]}
          >
            {item.name}
          </Text>

          <Text style={styles.quantity}>
            Quantity: {item.quantity}
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => dispatch(deleteItem(item.id))}
      >
        <Text style={styles.actionText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    padding: 15,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 8,
    elevation: 2,
  },
  itemInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  checkbox: {
    fontSize: 25,
    marginRight: 12,
    color: "#2E7D32",
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333333",
  },
  purchased: {
    textDecorationLine: "line-through",
    color: "#999999",
  },
  quantity: {
    fontSize: 13,
    color: "#777777",
    marginTop: 4,
  },
  deleteButton: {
    backgroundColor: "#D32F2F",
    padding: 8,
    borderRadius: 5,
  },
  actionText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 12,
  },
});
