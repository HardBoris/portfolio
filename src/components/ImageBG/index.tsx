import React from "react";
import { Image, ImageProps } from "react-native";

import { styles } from "./styles";

type ImageBGProps = ImageProps;

export function ImageBG({ ...rest }: ImageBGProps) {
  return <Image {...rest} style={styles.bgimage} resizeMode="center" />;
}
