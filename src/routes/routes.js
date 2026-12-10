import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StartScreen } from "../screens/StartScreen";
import { HomeScreen } from "../screens/HomeScreen";
import { RestaurantsScreen } from "../screens/RestaurantsScreen";
import { DetailsProduct } from "../screens/DetailsProduct";
import { CartScreen } from "../screens/CartScreen";

export const AppRouter = () => {
  const Stack = createNativeStackNavigator();

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="start"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="start" component={StartScreen} />
        <Stack.Screen name="home" component={HomeScreen} />
        <Stack.Screen name="restaurants" component={RestaurantsScreen} />
        <Stack.Screen name="details" component={DetailsProduct} />
        <Stack.Screen name="cart" component={CartScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
