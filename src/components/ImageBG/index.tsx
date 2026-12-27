import React from "react";
import { Image, ImageProps } from "react-native";

import { styles } from "./styles";

type ImageBGProps = ImageProps & {
  circle: boolean;
};

export function ImageBG({ circle, ...rest }: ImageBGProps) {
  return (
    <Image
      {...rest}
      style={circle ? [styles.bgImage, styles.bgCircle] : styles.bgImage}
      resizeMode="contain"
    />
  );
}
