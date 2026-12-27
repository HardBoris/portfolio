import React from "react";
import { Text, View } from "react-native";
import { styles } from "./styles";
import { ImageBG } from "../../components/ImageBG";
import retrato from "../../../assets/bg_3x4.jpg";
import { LinkerBG } from "../../components/LinkerBG";

export function Home() {
  return (
    <View style={styles.homeContainer}>
      <View style={styles.imageContainer}>
        <ImageBG source={retrato} circle={true} />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.texto}>Boris Gaibor</Text>
      </View>
      <View style={styles.linkContainer}>
        <LinkerBG
          icon="linkedin-square"
          rota="https://www.linkedin.com/in/borisgaibor/"
        />
      </View>
      <View style={styles.linkContainer}>
        <LinkerBG icon="github" rota="https://github.com/HardBoris" />
      </View>
      <View style={styles.linkContainer}>
        <LinkerBG icon="envelope" rota="mailto:b.gaibor03@gmail.com" />
      </View>
    </View>
  );
}
