import { View, Text, StyleSheet, Button } from "react-native";
export const CambioClaveForm = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text>Cambio de Clave</Text>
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

