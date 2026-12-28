import { StyleSheet } from "react-native";
import { light } from "../../theme/colors";

export const createStyles = (c: typeof light) =>
  StyleSheet.create({
    cardContainer: {
      width: 300,
      height: 50,
      margin: 5,
      flexDirection: "row",
      justifyContent: "space-evenly",
      alignItems: "center",
      backgroundColor: c.marcaProfunda,
      borderRadius: 5,
    },
    imageContainer: {
      width: 50,
      height: "100%",
      justifyContent: "center",
      alignItems: "center",
      borderWidth: 1,
    },
    image: { width: 30, height: 30 },
    levelContainer: {
      width: 200,
      height: "100%",
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      //borderWidth: 1,
    },
  });
