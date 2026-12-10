import { Pressable, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { WithLocalSvg } from "react-native-svg/css";
import { styles } from "./style";

import navCart from "../../assets/images/nav-cart.svg";
import navAdd from "../../assets/images/nav-add.svg";
import navHome from "../../assets/images/nav-home.svg";
import navProfile from "../../assets/images/nav-profile.svg";

export const BottomNav = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.navItem}
        onPress={() => navigation.navigate("cart")}
        accessibilityRole="button"
        accessibilityLabel="Meu carrinho"
      >
        <WithLocalSvg asset={navCart} width={38} height={38} />
      </Pressable>

      <Pressable
        style={styles.navItem}
        onPress={() => navigation.navigate("restaurants")}
        accessibilityRole="button"
        accessibilityLabel="Restaurantes"
      >
        <WithLocalSvg asset={navAdd} width={38} height={38} />
      </Pressable>

      <Pressable
        style={styles.navItem}
        onPress={() => navigation.navigate("home")}
        accessibilityRole="button"
        accessibilityLabel="Início"
      >
        <WithLocalSvg asset={navHome} width={30} height={33} />
      </Pressable>

      <Pressable
        style={styles.navItem}
        onPress={() => navigation.navigate("start")}
        accessibilityRole="button"
        accessibilityLabel="Perfil"
      >
        <WithLocalSvg asset={navProfile} width={38} height={38} />
      </Pressable>
    </View>
  );
};
