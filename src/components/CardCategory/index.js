import { Image, Pressable, Text, View } from "react-native";
import { styles } from "./style";

export const CardCategory = ({
  image,
  title,
  description,
  priceText,
  onPress,
  cropTop,
}) => {
  return (
    <Pressable style={styles.cardContainer} onPress={onPress}>
      <View style={styles.imageBox}>
        <Image
          source={image}
          style={[styles.cardImage, cropTop && styles.croppedAcaiImage]}
          resizeMode="cover"
        />
      </View>

      <View style={styles.textBox}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description} numberOfLines={3}>
          {description}
        </Text>
      </View>

      <Text style={styles.priceText}>{priceText}</Text>
    </Pressable>
  );
};
