import { Image, Pressable, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { ButtonPrimary } from "../../components/ButtonPrimary";
import { ButtonOutline } from "../../components/ButtonOutline";
import logo from "../../assets/images/logo-delizery.png";
import { colors } from "../../themes/colors";
import { styles } from "./style";

export const StartScreen = () => {
  const navigation = useNavigation();

  return (
    <LinearGradient
      colors={[colors.colorTertiary, colors.colorBackground]}
      locations={[0.11538, 0.60096]}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.containerStartScreen}
    >
      <View style={styles.heroSection}>
        <View style={styles.logoWrapper}>
          <Image
            source={logo}
            style={styles.logoImage}
            resizeMode="contain"
            accessibilityLabel="Logótipo DeliZery"
          />
        </View>

        <Text style={styles.textTitle}>Bem-vindo ao DeliZery</Text>

        <Text style={styles.textWelcome}>
          Peça seus pratos favoritos e receba rapidinho, onde você estiver.
        </Text>
      </View>

      <View style={styles.actionsSection}>
        <ButtonPrimary
          title="ENTRAR"
          onPress={() => navigation.navigate("home")}
        />

        <ButtonOutline
          title="Criar Conta"
          onPress={() => navigation.navigate("home")}
        />

        <Pressable style={styles.forgotButton}>
          <Text style={styles.forgotText}>Esqueceu a senha?</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
};
