import React from "react";
import { View, Text, ScrollView } from "react-native";
import bgLogo from "../../../assets/bg-flag.jpg";
import { styles } from "./styles";
import { ImageBG } from "../../components/ImageBG";
import { Image } from "expo-image";
import { FontAwesome } from "@expo/vector-icons";

export function Skills() {
  return (
    <ScrollView>
      <View style={styles.skillsContainer}>
        <View style={styles.imageContainer}>
          <ImageBG source={bgLogo} circle={true} />
        </View>
        <View>
          <Text>BG Solutions</Text>
        </View>
        <View style={styles.skillLevelContainer}>
          <Image
            style={styles.img}
            source="https://skillicons.dev/icons?i=html"
            contentFit="cover"
          />
          <View style={styles.levelContainer}>
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
          </View>
        </View>
        <View style={styles.skillLevelContainer}>
          <Image
            style={styles.img}
            source="https://skillicons.dev/icons?i=css"
            contentFit="cover"
          />
          <View style={styles.levelContainer}>
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
          </View>
        </View>
        <View style={styles.skillLevelContainer}>
          <Image
            style={styles.img}
            source="https://skillicons.dev/icons?i=js"
            contentFit="cover"
          />
          <View style={styles.levelContainer}>
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
          </View>
        </View>
        <View style={styles.skillLevelContainer}>
          <Image
            style={styles.img}
            source="https://skillicons.dev/icons?i=react"
            contentFit="cover"
          />
          <View style={styles.levelContainer}>
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
          </View>
        </View>
        <View style={styles.skillLevelContainer}>
          <Image
            style={styles.img}
            source="https://skillicons.dev/icons?i=nodejs"
            contentFit="cover"
          />
          <View style={styles.levelContainer}>
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
          </View>
        </View>
        <View style={styles.skillLevelContainer}>
          <Image
            style={styles.img}
            source="https://skillicons.dev/icons?i=ts"
            contentFit="cover"
          />
          <View style={styles.levelContainer}>
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
            <FontAwesome name="star" size={20} color={"#ffff00"} />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
