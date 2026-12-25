import React from "react";
import { Image, ImageProps } from "react-native";

import { styles } from "./styles";

type BGimageProps = ImageProps;

export function BGimage({ ...rest }: BGimageProps) {
  return <Image {...rest} style={styles.bgimage} resizeMode="center" />;
}
