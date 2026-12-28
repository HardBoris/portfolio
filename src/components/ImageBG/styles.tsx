import { StyleSheet } from "react-native";
import { light } from "../../theme/colors";

export const createStyles = (c: typeof light) =>
  StyleSheet.create({
    imageContainer: {
      width: 200,
      height: 200,
      justifyContent: "center",
      alignItems: "center",
    },
    bgImage: {
      width: "100%",
      height: "100%",
      backgroundColor: c.fondo,
    },
    bgCircle: {
      borderRadius: "50%",
    },
  });
