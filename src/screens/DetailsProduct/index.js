import { useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { WithLocalSvg } from "react-native-svg/css";
import { QuantityControl } from "../../components/QuantityControl";
import { styles } from "./style";

import productBurger from "../../assets/images/product-burger.png";
import iconBack from "../../assets/images/icon-back.svg";
import iconHeart from "../../assets/images/icon-heart.svg";
import iconStar from "../../assets/images/icon-star.svg";

const SIZES = ["Simples", "Duplo", "Triplo"];
const ADDONS = ["Bacon", "Queijo extra", "Ovo", "Picles"];

export const DetailsProduct = () => {
  const navigation = useNavigation();
  const [selectedSize, setSelectedSize] = useState("Duplo");
  const [selectedAddons, setSelectedAddons] = useState(["Bacon"]);
  const [quantity, setQuantity] = useState(1);

  const toggleAddon = (addon) => {
    setSelectedAddons((prev) =>
      prev.includes(addon)
        ? prev.filter((item) => item !== addon)
        : [...prev, addon]
    );
  };

  const totalPrice = (38.79 * quantity).toFixed(2).replace(".", ",");

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topHeader}>
          <Pressable
            style={styles.iconCard}
            onPress={() => navigation.goBack()}
            accessibilityRole="button"
            accessibilityLabel="Voltar"
          >
            <WithLocalSvg asset={iconBack} width={24} height={24} />
          </Pressable>

          <Pressable
            style={styles.iconCard}
            accessibilityRole="button"
            accessibilityLabel="Favoritar"
          >
            <WithLocalSvg asset={iconHeart} width={24} height={24} />
          </Pressable>
        </View>

        <Image
          source={productBurger}
          style={styles.heroImage}
          resizeMode="cover"
        />

        <View style={styles.detailsSheet}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>Coliseu Saboroso</Text>
            <Text style={styles.price}>R$ 38,79</Text>
          </View>

          <View style={styles.ratingRow}>
            <WithLocalSvg asset={iconStar} width={15} height={15} />
            <Text style={styles.ratingText}>4.8 - 30-45 min</Text>
          </View>

          <Text style={styles.description}>
            Pão brioche macio, dois hambúrgueres suculentos, queijo cheddar
            derretido, molho especial cremoso e picles crocantes.
          </Text>

          <Text style={styles.sectionLabel}>Tamanho</Text>
          <View style={styles.optionsRow}>
            {SIZES.map((size) => {
              const active = selectedSize === size;
              return (
                <Pressable
                  key={size}
                  style={[styles.optionChip, active && styles.optionChipActive]}
                  onPress={() => setSelectedSize(size)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      active && styles.optionTextActive,
                    ]}
                  >
                    {size}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.sectionLabel}>Adicionais</Text>
          <View style={styles.addonsGrid}>
            {ADDONS.map((addon) => {
              const active = selectedAddons.includes(addon);
              return (
                <Pressable
                  key={addon}
                  style={[styles.optionChip, active && styles.optionChipActive]}
                  onPress={() => toggleAddon(addon)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      active && styles.optionTextActive,
                    ]}
                  >
                    {addon}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <QuantityControl
          quantity={quantity}
          onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
          onIncrease={() => setQuantity((q) => q + 1)}
        />

        <Pressable
          style={styles.addButton}
          onPress={() => navigation.navigate("cart")}
        >
          <Text style={styles.addButtonText}>Adicionar - R${totalPrice}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};
