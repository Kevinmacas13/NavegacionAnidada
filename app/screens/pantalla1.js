import { StyleSheet, Text, View, Button } from "react-native";

export function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text>Pantalla Home</Text>

      <Button
        title="Ir a Configuracion"
        onPress={() => navigation.navigate("SettingsTab")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
