import { StyleSheet } from "react-native";
import { light } from "../../theme/colors";

export const createStyles = (c: typeof light) =>
  StyleSheet.create({
    homeContainer: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: c.borde,
    },
    imageContainer: {
      borderWidth: 2,
    },
    textContainer: {
      width: 300,
      height: 50,
      margin: 5,
    },
    linkContainer: {
      width: 300,
      height: 50,
      margin: 5,
    },
    texto: {
      fontSize: 30,
      fontWeight: "bold",
      textAlign: "center",
      color: c.marcaProfunda,
    },
  });
