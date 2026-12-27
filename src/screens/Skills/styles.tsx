import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  skillsContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  imageContainer: {
    width: 200,
    height: 200,
    margin: 5,
  },
  img: { width: 30, height: 30 },
  skillLevelContainer: {
    width: 300,
    height: 50,
    margin: 5,
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    backgroundColor: "blue",
    borderRadius: 5,
  },
  levelContainer: {
    width: 200,
    height: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    //borderWidth: 1,
  },
  textContainer: {
    width: 300,
    height: 50,
    margin: 5,
  },
  texto: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
  },
});
