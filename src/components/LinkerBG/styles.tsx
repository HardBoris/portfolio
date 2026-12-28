import { StyleSheet } from "react-native";
import { light } from "../../theme/colors";

export const createStyles = (c: typeof light) =>
  StyleSheet.create({
    linker: {
      width: "100%",
      height: "100%",
      padding: 5,
      borderRadius: 5,
      backgroundColor: c.marcaProfunda,
      justifyContent: "center",
    },
    linkCaption: {
      fontSize: 20,
      textAlign: "center",
      fontWeight: "bold",
      color: c.sobreAccion,
    },
    pressLinker: { backgroundColor: c.sobreAccion, borderWidth: 1 },
    pressCaption: { color: c.marcaProfunda },
  });
