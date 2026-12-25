import React from "react";
import { Pressable, Text } from "react-native";
import * as WebBrowser from "expo-web-browser";
import { styles } from "./styles";

interface LinkerBGProps {
  rota: string;
  caption: string;
}

export function LinkerBG({ rota, caption }: LinkerBGProps) {
  const openSite = async () => {
    await WebBrowser.openBrowserAsync(`${rota}`);
  };
  return (
    <Pressable
      style={styles.linker}
      accessibilityRole="link"
      onPress={openSite}
    >
      <Text style={styles.linkCaption}>{caption}</Text>
    </Pressable>
  );
}
