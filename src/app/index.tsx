
import { View, StyleSheet } from "react-native";

import Header from "../components/Header";
import AddItem from "../components/AddItem";
import ShoppingList from "../components/ShoppingList";

export default function Index() {
  return (
    <View style={styles.container}>
      <Header />
      <AddItem />
      <ShoppingList />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
});
