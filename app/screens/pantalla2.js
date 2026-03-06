import { StyleSheet, Text, View, Button } from "react-native";

export function SettingsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text>Pantalla Settings</Text>

      <Button
        title="Ir a Inicio"
        onPress={() => navigation.navigate("HomeTab")}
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
