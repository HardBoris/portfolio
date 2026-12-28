import React from "react";
import { View } from "react-native";
import { Image, ImageProps } from "expo-image";
import { createStyles } from "./styles";
import { FontAwesome } from "@expo/vector-icons";
import { useTheme } from "../../theme/useTheme.native";

type LevelCardBGProps = ImageProps & {
  iconName: string;
  level: number;
};

export function LevelCardBG({ iconName, level }: LevelCardBGProps) {
  const c = useTheme();
  const styles = createStyles(c);
  const emptyStars = () =>
    Array.from({ length: 5 - level }, (_, index) => (
      <FontAwesome key={5 - index} name="star" size={20} color="#000" />
    ));
  const goldStars = () =>
    Array.from({ length: level }, (_, index) => (
      <FontAwesome key={index} name="star" size={20} color="#ffff00" />
    ));
  return (
    <View style={styles.cardContainer}>
      <Image
        style={styles.image}
        source={`https://skillicons.dev/icons?i=${iconName}`}
        contentFit="cover"
      />
      <View style={styles.levelContainer}>
        {goldStars().concat(emptyStars())}
      </View>
    </View>
  );
}
