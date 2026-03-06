import { View, Text, StyleSheet, Button } from "react-native";
export const LoginForm = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text>Login</Text>
      <View style={styles.botones}>
        <Button
          title="Ir a Registro"
          onPress={() => navigation.navigate("Registro")}
        ></Button>
        <Button
          title="Ir a Cambio de Clave"
          onPress={() => navigation.navigate("CambioClave")}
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
