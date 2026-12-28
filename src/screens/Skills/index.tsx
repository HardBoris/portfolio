import { View, Text, ScrollView } from "react-native";
import retrato from "../../../assets/bg-round.png";
import { createStyles } from "./styles";
import { ImageBG } from "../../components/ImageBG";
import { LevelCardBG } from "../../components/LevelCardBG";
import { Data } from "../../services";
import { useTheme } from "../../theme/useTheme.native";

export function Skills() {
  const c = useTheme();
  const styles = createStyles(c);
  return (
    <ScrollView>
      <View style={styles.skillsContainer}>
        {/* <View style={styles.imageContainer}> */}
        <ImageBG source={retrato} circle={true} />
        {/* </View> */}
        <View style={styles.textContainer}>
          <Text style={styles.texto}>Boris Gaibor</Text>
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
