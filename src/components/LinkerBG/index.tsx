import React, { ComponentProps } from "react";
import { Pressable, Text, Linking } from "react-native";
import { styles } from "./styles";
import { FontAwesome } from "@expo/vector-icons";
import * as WebBrowser from "expo-web-browser";

interface LinkerBGProps {
  rota: string;
  caption?: string;
  icon?: ComponentProps<typeof FontAwesome>["name"];
}

export function LinkerBG({ rota, caption, icon }: LinkerBGProps) {
  const openLink = () => Linking.openURL(rota);
  const openSite = async () => await WebBrowser.openBrowserAsync(`${rota}`);
  return (
    <Pressable
      style={styles.linker}
      accessibilityRole="link"
      onPress={rota.startsWith("https") ? openSite : openLink}
    >
      <Text style={styles.linkCaption}>
        <FontAwesome name={icon} size={30} />
        {caption}
      </Text>
    </Pressable>
  );
}
