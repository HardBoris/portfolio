import React from "react";
import { Image, ImageProps, View } from "react-native";

import { createStyles } from "./styles";
import { useTheme } from "../../theme/useTheme.native";

type ImageBGProps = ImageProps & {
  circle: boolean;
};

export function ImageBG({ circle, ...rest }: ImageBGProps) {
  const c = useTheme();
  const styles = createStyles(c);
  return (
    <View style={styles.imageContainer}>
      <Image
        {...rest}
        style={circle ? [styles.bgImage, styles.bgCircle] : styles.bgImage}
        resizeMode="cover"
      />
    </View>
  );
}
