import React from "react";
import { Pressable, PressableProps, Text } from "react-native";
import { styles } from "./styles";

type ButtonBGProps = PressableProps & {
  caption: string;
};

export function ButtonBG({ caption, onPress }: ButtonBGProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.bgButton,
        pressed && styles.pressContainer,
      ]}
      accessibilityRole="button"
      onPress={onPress}
    >
      {({ pressed }) => (
        <Text style={[styles.buttonCaption, pressed && styles.pressCaption]}>
          {caption}
        </Text>
      )}
    </Pressable>
  );
}
