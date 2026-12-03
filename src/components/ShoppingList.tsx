
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from "react-native";
import { useSelector } from "react-redux";

import type { RootState } from "../redux/store";
import ShoppingItem from "./ShoppingItem";

export default function ShoppingList() {
  const items = useSelector(
    (state: RootState) => state.shopping.items
  );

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
            <ShoppingItem item={item} />
          )}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 15,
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
