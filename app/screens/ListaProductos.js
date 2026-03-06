import { StyleSheet, Text, View, Button } from "react-native";

export const ListaProductos = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text>Lista de Productos</Text>
      <Button
        title="Ir a Home"
        onPress={() => navigation.navigate("HomeNav")}
      ></Button>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
