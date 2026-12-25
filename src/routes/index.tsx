import { NavigationContainer } from "@react-navigation/native";
import { PublicRoutes } from "./public";

export const Routes = () => {
  return (
    <NavigationContainer>
      <PublicRoutes />
    </NavigationContainer>
  );
};
