import React from "react";
import { Text, View } from "react-native";
import { styles } from "./styles";
import { ImageBG } from "../../components/ImageBG";
import retrato from "../../../assets/bg_3x4.jpg";
import { ButtonBG } from "../../components/ButtonBG";
import { LinkerBG } from "../../components/LinkerBG";

export function Home() {
  return (
    <View style={styles.homeContainer}>
      <View style={styles.imageContainer}>
        <ImageBG source={retrato} />
      </View>
      <View style={styles.buttonContainer}>
        <ButtonBG
          caption="Prueba"
          onPress={() => console.log("soy el boton")}
        />
      </View>
      <View style={styles.linkContainer}>
        <LinkerBG caption="test" rota="https://github.com/HardBoris" />
      </View>
    </View>
  );
}
