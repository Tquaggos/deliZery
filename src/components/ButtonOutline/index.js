import { Pressable, Text } from "react-native";
import { styles } from "./style";

export const ButtonOutline = ({ title, onPress }) => {
  return (
    <Pressable style={styles.btnOutline} onPress={onPress}>
      <Text style={styles.txtBtnOutline}>{title}</Text>
    </Pressable>
  );
};
