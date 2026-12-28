import React, { ComponentProps } from "react";
import { Pressable, Text, Linking } from "react-native";
import { createStyles } from "./styles";
import { FontAwesome } from "@expo/vector-icons";
import * as WebBrowser from "expo-web-browser";
import { useTheme } from "../../theme/useTheme.native";

interface LinkerBGProps {
  rota: string;
  caption?: string;
  icon?: ComponentProps<typeof FontAwesome>["name"];
}

export function LinkerBG({ rota, caption, icon }: LinkerBGProps) {
  const c = useTheme();
  const styles = createStyles(c);
  const openLink = () => Linking.openURL(rota);
  const openSite = async () => await WebBrowser.openBrowserAsync(`${rota}`);
  return (
    <Pressable
      style={({ pressed }) => [styles.linker, pressed && styles.pressLinker]}
      accessibilityRole="link"
      onPress={rota.startsWith("https") ? openSite : openLink}
    >
      {/* <Text style={styles.linkCaption}>
        <FontAwesome name={icon} size={30} />
        {caption}
      </Text> */}
      {({ pressed }) => (
        <Text style={[styles.linkCaption, pressed && styles.pressCaption]}>
          <FontAwesome name={icon} size={30} />
          {caption}
        </Text>
      )}
    </Pressable>
  );
}
