import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { WithLocalSvg } from "react-native-svg/css";
import { OurOffers } from "../../components/OurOffers";
import { CardCategory } from "../../components/CardCategory";
import { BottomNav } from "../../components/BottomNav";
import { colors } from "../../themes/colors";
import { styles } from "./style";

import iconLocation from "../../assets/images/icon-location.svg";
import iconNotification from "../../assets/images/icon-notification.svg";
import iconSearch from "../../assets/images/icon-search.svg";
import productBurger from "../../assets/images/product-burger.png";
import categoryPizza from "../../assets/images/category-pizza.png";
import productAcai from "../../assets/images/product-acai.png";
import categoryDrinks from "../../assets/images/category-drinks.png";

export const HomeScreen = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.containerHomeScreen}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <Pressable
            onPress={() => navigation.navigate("restaurants")}
            accessibilityRole="button"
            accessibilityLabel="Localização"
          >
            <WithLocalSvg asset={iconLocation} width={30} height={30} />
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Notificações"
          >
            <WithLocalSvg asset={iconNotification} width={40} height={40} />
          </Pressable>
        </View>

        <View style={styles.searchBox}>
          <WithLocalSvg asset={iconSearch} width={20} height={20} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar novos pratos"
            placeholderTextColor={colors.colorGray}
          />
        </View>

        <OurOffers onOfferPress={() => navigation.navigate("details")} />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categorias</Text>
          <Pressable onPress={() => navigation.navigate("restaurants")}>
            <Text style={styles.seeAllText}>Ver tudo</Text>
          </Pressable>
        </View>

        <View style={styles.categoriesWrapper}>
          <View style={styles.verticalDivider} />

          <View style={styles.categoriesRow}>
            <CardCategory
              image={productBurger}
              title="Hambúrgueres"
              description="Os melhores hambúrgueres para matar sua fome!"
              priceText="A partir de: R$15.00"
              onPress={() => navigation.navigate("details")}
            />
            <CardCategory
              image={categoryPizza}
              title="Pizzas"
              description="Os melhores pizzas da sua região para matar sua fome!"
              priceText="A partir de: R$25.00"
              onPress={() => navigation.navigate("details")}
            />
          </View>

          <View style={styles.categoriesRow}>
            <CardCategory
              image={productAcai}
              title="Açaís"
              description="As melhores bem mais avaliadas da sua região"
              priceText="A partir de: R$10.00"
              cropTop
              onPress={() => navigation.navigate("details")}
            />
            <CardCategory
              image={categoryDrinks}
              title="Bebidas"
              description="As melhores adegas da sua região"
              priceText="A partir de: R$10.00"
              onPress={() => navigation.navigate("details")}
            />
          </View>
        </View>
      </ScrollView>

      <BottomNav />
    </SafeAreaView>
  );
};
