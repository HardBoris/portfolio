import React, { ComponentProps } from "react";
import { Pressable, Text, Linking } from "react-native";
import { styles } from "./styles";
import { FontAwesome } from "@expo/vector-icons";

interface LinkerBGProps {
  rota: string;
  caption?: string;
  icon?: ComponentProps<typeof FontAwesome>["name"];
}

export function LinkerBG({ rota, caption, icon }: LinkerBGProps) {
  return (
    <Pressable
      style={styles.linker}
      accessibilityRole="link"
      onPress={() => Linking.openURL(rota)}
    >
      <Text style={styles.linkCaption}>
        <FontAwesome name={icon} size={30} />
        {caption}
      </Text>
    </Pressable>
  );
}
