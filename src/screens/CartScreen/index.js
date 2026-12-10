import { useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { WithLocalSvg } from "react-native-svg/css";
import { QuantityControl } from "../../components/QuantityControl";
import { styles } from "./style";

import productBurger from "../../assets/images/product-burger.png";
import productAcai from "../../assets/images/product-acai.png";
import iconBack from "../../assets/images/icon-back.svg";
import iconHomeCard from "../../assets/images/icon-home-card.svg";
import iconCoupon from "../../assets/images/icon-coupon.svg";
import iconTrash from "../../assets/images/icon-trash.svg";

const formatBRL = (value) => `R$ ${value.toFixed(2).replace(".", ",")}`;

export const CartScreen = () => {
  const navigation = useNavigation();
  const [burgerQty, setBurgerQty] = useState(1);
  const [acaiQty, setAcaiQty] = useState(1);
  const [hasCoupon, setHasCoupon] = useState(true);

  const subtotal = burgerQty * 38.79 + acaiQty * 10.0;
  const delivery = 5.0;
  const discount = hasCoupon ? Math.floor(subtotal * 10) / 100 : 0;
  const total = Math.max(0, subtotal - discount);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable
            style={styles.backButton}
            onPress={() => navigation.goBack()}
            accessibilityRole="button"
            accessibilityLabel="Voltar"
          >
            <WithLocalSvg asset={iconBack} width={24} height={24} />
          </Pressable>
          <Text style={styles.headerTitle}>Meu carrinho</Text>
        </View>

        <Pressable
          style={styles.homeButton}
          onPress={() => navigation.navigate("home")}
          accessibilityRole="button"
          accessibilityLabel="Ir para início"
        >
          <WithLocalSvg asset={iconHomeCard} width={45} height={45} />
        </Pressable>
      </View>

      <ScrollView
        style={styles.itemsScroll}
        contentContainerStyle={styles.itemsContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.cartItem}>
          <Image
            source={productBurger}
            style={styles.burgerThumb}
            resizeMode="cover"
          />
          <View style={styles.itemInfo}>
            <Text style={styles.itemTitle}>Coliseu Saboroso</Text>
            <View style={styles.itemMetaRow}>
              <Text style={styles.itemSubtitle}>O Coliseu</Text>
              <Text style={styles.itemPrice}>R$ 38,79</Text>
            </View>
          </View>
          <QuantityControl
            quantity={burgerQty}
            onDecrease={() => setBurgerQty((q) => Math.max(0, q - 1))}
            onIncrease={() => setBurgerQty((q) => q + 1)}
          />
        </View>

        <View style={styles.cartItem}>
          <View style={styles.acaiThumbWrapper}>
            <Image
              source={productAcai}
              style={styles.acaiThumb}
              resizeMode="cover"
            />
          </View>
          <View style={styles.itemInfo}>
            <Text style={styles.itemTitle}>Açai da Felicidade</Text>
            <Text style={styles.itemSubtitle}>Maquina Açai - 400ml</Text>
            <Text style={styles.itemPrice}>R$ 10,00</Text>
          </View>
          <QuantityControl
            quantity={acaiQty}
            onDecrease={() => setAcaiQty((q) => Math.max(0, q - 1))}
            onIncrease={() => setAcaiQty((q) => q + 1)}
          />
        </View>

        {hasCoupon && (
          <View style={styles.couponBanner}>
            <View style={styles.couponLeft}>
              <View style={styles.couponIconRotated}>
                <WithLocalSvg asset={iconCoupon} width={20} height={20} />
              </View>
              <Text style={styles.couponText}>Cupom ZERY10 aplicado</Text>
            </View>

            <Pressable
              style={styles.couponRemove}
              onPress={() => setHasCoupon(false)}
            >
              <Text style={styles.couponRemoveText}>Remover</Text>
              <WithLocalSvg asset={iconTrash} width={18} height={20} />
            </Pressable>
          </View>
        )}
      </ScrollView>

      <View style={styles.summaryFooter}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Subtotal</Text>
          <Text style={styles.summaryValue}>{formatBRL(subtotal)}</Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Entrega</Text>
          <Text style={styles.summaryValue}>{formatBRL(delivery)}</Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Desconto</Text>
          <Text style={styles.summaryValue}>
            -R${discount.toFixed(2).replace(".", ",")}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>
            R${total.toFixed(2).replace(".", ",")}
          </Text>
        </View>

        <Pressable
          style={styles.checkoutButton}
          onPress={() => navigation.navigate("home")}
        >
          <Text style={styles.checkoutButtonText}>Finalizar pedido</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};
