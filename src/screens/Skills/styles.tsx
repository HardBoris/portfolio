import { StyleSheet } from "react-native";
import { light } from "../../theme/colors";

export const createStyles = (c: typeof light) =>
  StyleSheet.create({
    skillsContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: c.borde,
    },
    imageContainer: {
      borderWidth: 2,
      justifyContent: "flex-start",
    },
    img: { width: 30, height: 30 },
    textContainer: {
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
