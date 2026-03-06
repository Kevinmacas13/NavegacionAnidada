import { View, Text, StyleSheet, Button } from "react-native";

export const RegistroForm = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text>Home</Text>
      <View style={styles.botones}>
        <Button
          title="Ir a contactos"
          onPress={() => navigation.navigate("ContactsNav")}
        ></Button>
        <Button
          title="Ir a productos"
          onPress={() => navigation.navigate("ProductosNav")}
        ></Button>
      </View>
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
  botones: {
    flexDirection: "row",
    justifyContent: "space-around",
    gap: 30,
    marginTop: 20,
  },
});
