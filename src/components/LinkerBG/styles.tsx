import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  linker: {
    width: "100%",
    height: "100%",
    padding: 5,
    borderRadius: 5,
    backgroundColor: "blue",
    justifyContent: "center",
  },
  linkCaption: {
    fontSize: 20,
    textAlign: "center",
    fontWeight: "bold",
    color: "white",
  },
  pressLinker: { backgroundColor: "white", borderWidth: 1 },
  pressCaption: { color: "black" },
});
