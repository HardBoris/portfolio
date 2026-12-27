import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Home } from "../screens/Home";
import { Skills } from "../screens/Skills";
import { FontAwesome } from "@expo/vector-icons";

const { Navigator, Screen } = createBottomTabNavigator();

export const PublicRoutes = () => {
  return (
    <Navigator
      screenOptions={{
        tabBarLabelStyle: { fontSize: 12 },
        tabBarItemStyle: {
          borderRadius: 5,
          overflow: "hidden",
          marginHorizontal: 5,
        },
        tabBarActiveBackgroundColor: "blue",
        tabBarActiveTintColor: "white",
        tabBarInactiveBackgroundColor: "white",
        tabBarInactiveTintColor: "blue",
      }}
    >
      <Screen
        name="home"
        component={Home}
        options={{
          tabBarIcon: ({ color }) => (
            <FontAwesome name="home" size={30} color={color} />
          ),
        }}
      />
      <Screen
        name="skills"
        component={Skills}
        options={{
          tabBarIcon: ({ color }) => (
            <FontAwesome name="trophy" size={30} color={color} />
          ),
        }}
      />
    </Navigator>
  );
};
