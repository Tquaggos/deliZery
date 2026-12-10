import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.colorBackground,
    borderRadius: 10,
    width: 96,
    height: 40,
    paddingHorizontal: 4,
  },
  iconButton: {
    width: 30,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  quantityText: {
    fontFamily: fonts.fontBody,
    fontSize: 22,
    color: colors.colorWhite,
  },
});
