import { Pressable, Text, View } from "react-native";
import { WithLocalSvg } from "react-native-svg/css";
import { styles } from "./style";

import iconMinus from "../../assets/images/icon-minus.svg";
import iconPlus from "../../assets/images/icon-plus.svg";

export const QuantityControl = ({ quantity, onDecrease, onIncrease }) => {
  return (
    <View style={styles.container}>
      <Pressable
        style={styles.iconButton}
        onPress={onDecrease}
        accessibilityRole="button"
        accessibilityLabel="Diminuir quantidade"
      >
        <WithLocalSvg asset={iconMinus} width={30} height={29} />
      </Pressable>

      <Text style={styles.quantityText}>{quantity}</Text>

      <Pressable
        style={styles.iconButton}
        onPress={onIncrease}
        accessibilityRole="button"
        accessibilityLabel="Aumentar quantidade"
      >
        <WithLocalSvg asset={iconPlus} width={30} height={30} />
      </Pressable>
    </View>
  );
};
