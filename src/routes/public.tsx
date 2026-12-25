import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Home } from "../screens/Home";
import { Skills } from "../screens/Skills";
import { House, Award } from "lucide-react-native";

const { Navigator, Screen } = createBottomTabNavigator();

export const PublicRoutes = () => {
  return (
    <Navigator>
      <Screen
        name="home"
        component={Home}
        options={{ tabBarIcon: () => <House color="blue" /> }}
      />
      <Screen
        name="skills"
        component={Skills}
        options={{ tabBarIcon: () => <Award color="red" /> }}
      />
    </Navigator>
  );
};
