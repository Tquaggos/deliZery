import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { WithLocalSvg } from "react-native-svg/css";
import { styles } from "./style";

import bannerBurger from "../../assets/images/banner-burger.png";
import bannerAcai from "../../assets/images/banner-acai.png";
import bannerMango from "../../assets/images/banner-mango.png";
import bannerEllipseRed from "../../assets/images/banner-ellipse-red.svg";

export const OurOffers = ({ onOfferPress }) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      <Pressable style={styles.offerCardBurger} onPress={onOfferPress}>
        <View style={styles.ellipseWrapper}>
          <WithLocalSvg asset={bannerEllipseRed} width={396} height={352} />
        </View>

        <View style={styles.burgerTextGroup}>
          <Text style={styles.offerDiscount}>30% OFF</Text>
          <Text style={styles.offerTitle}>Burger Artesanal Sabor Incrivel</Text>
          <View style={styles.offerButton}>
            <Text style={styles.offerButtonText}>Comprar agora</Text>
          </View>
        </View>

        <Image source={bannerBurger} style={styles.burgerImage} resizeMode="cover" />
      </Pressable>

      <Pressable style={styles.offerCardAcai} onPress={onOfferPress}>
        <Image source={bannerAcai} style={styles.acaiBannerImage} resizeMode="cover" />
      </Pressable>

      <Pressable style={styles.offerCardMango} onPress={onOfferPress}>
        <Image source={bannerMango} style={styles.mangoBannerImage} resizeMode="cover" />
      </Pressable>
    </ScrollView>
  );
};
