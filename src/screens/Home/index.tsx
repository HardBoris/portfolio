import React from "react";
import { Text, View } from "react-native";
import { createStyles } from "./styles";
import { ImageBG } from "../../components/ImageBG";
import bgLogo from "../../../assets/bg-flag.jpg";
import { LinkerBG } from "../../components/LinkerBG";
import { useTheme } from "../../theme/useTheme.native";

export function Home() {
  const c = useTheme();
  const styles = createStyles(c);
  return (
    <View style={styles.homeContainer}>
      <ImageBG source={bgLogo} circle={true} />
      <View style={styles.textContainer}>
        <Text style={styles.texto}>BG Solutions</Text>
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
