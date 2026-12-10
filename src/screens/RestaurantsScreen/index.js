import { Image, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { WithLocalSvg } from "react-native-svg/css";
import { BottomNav } from "../../components/BottomNav";
import { colors } from "../../themes/colors";
import { styles } from "./style";

import iconLocation from "../../assets/images/icon-location.svg";
import iconNotification from "../../assets/images/icon-notification.svg";
import iconSearch from "../../assets/images/icon-search.svg";
import restaurantJubilo from "../../assets/images/restaurant-jubilo.png";
import restaurantPaulista from "../../assets/images/restaurant-paulista.png";
import restaurantRepublica from "../../assets/images/restaurant-republica.png";

export const RestaurantsScreen = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <WithLocalSvg asset={iconLocation} width={30} height={30} />
          <WithLocalSvg asset={iconNotification} width={40} height={40} />
        </View>

        <View style={styles.searchBox}>
          <WithLocalSvg asset={iconSearch} width={20} height={20} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar restaurntes"
            placeholderTextColor={colors.colorGray}
          />
        </View>

        <Image
          source={restaurantJubilo}
          style={styles.heroImage}
          resizeMode="cover"
        />

        <View style={styles.sheetContainer}>
          <View style={styles.selectedLocationBar}>
            <WithLocalSvg asset={iconLocation} width={28} height={28} />
            <Text style={styles.selectedLocationText} numberOfLines={1}>
              Jubilo Pizzaria - Estr. do Campo Limpo, 300
            </Text>
          </View>

          <Pressable
            style={styles.branchCard}
            onPress={() => navigation.navigate("details")}
          >
            <Image
              source={restaurantPaulista}
              style={styles.branchImage}
              resizeMode="cover"
            />
            <View style={styles.branchInfo}>
              <WithLocalSvg asset={iconLocation} width={28} height={28} />
              <Text style={styles.branchAddress}>
                Alameda Santos, 2233 - Jardim Paulista, São Paulo - SP, 01419-002
              </Text>
            </View>
          </Pressable>

          <Pressable
            style={styles.branchCard}
            onPress={() => navigation.navigate("details")}
          >
            <Image
              source={restaurantRepublica}
              style={styles.branchImage}
              resizeMode="cover"
            />
            <View style={styles.branchInfo}>
              <WithLocalSvg asset={iconLocation} width={28} height={28} />
              <Text style={styles.branchAddress}>
                R. Araújo, 124 - República, São Paulo - SP, 01220-020
              </Text>
            </View>
          </Pressable>
        </View>
      </ScrollView>

      <BottomNav />
    </SafeAreaView>
  );
};
