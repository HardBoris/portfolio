import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  bgButton: {
    width: "100%",
    height: "100%",
    padding: 5,
    borderRadius: 5,
    backgroundColor: "blue",
    justifyContent: "center",
  },
  buttonCaption: {
    fontSize: 20,
    textAlign: "center",
    fontWeight: "bold",
    color: "white",
  },
  pressContainer: { backgroundColor: "white", borderWidth: 1 },
  pressCaption: { color: "black" },
  yes: { backgroundColor: "#00ff00" },
  not: { backgroundColor: "#ff0000" },
  warning: { backgroundColor: "#ffff00" },
});
