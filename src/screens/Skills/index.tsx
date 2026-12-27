import { View, Text, ScrollView } from "react-native";
import bgLogo from "../../../assets/bg-flag.jpg";
import { styles } from "./styles";
import { ImageBG } from "../../components/ImageBG";
import { LevelCardBG } from "../../components/LevelCardBG";
import { Data } from "../../services";

export function Skills() {
  return (
    <ScrollView>
      <View style={styles.skillsContainer}>
        <View style={styles.imageContainer}>
          <ImageBG source={bgLogo} circle={true} />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.texto}>BG Solutions</Text>
        </View>
        {Data.map((item) => (
          <LevelCardBG
            key={item.skill}
            iconName={item.icon}
            level={item.level}
          />
        ))}
      </View>
    </ScrollView>
  );
}
