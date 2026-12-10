import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
  cardContainer: {
    width: 145,
    height: 195,
    backgroundColor: colors.colorTertiary,
    borderWidth: 1,
    borderColor: colors.colorGray,
    borderRadius: 15,
    paddingHorizontal: 11,
    paddingTop: 8,
    paddingBottom: 10,
    justifyContent: "space-between",
    overflow: "hidden",
  },
  imageBox: {
    width: "100%",
    height: 86,
    borderRadius: 10,
    overflow: "hidden",
  },
  cardImage: {
    width: "100%",
    height: "100%",
  },
  croppedAcaiImage: {
    height: "114.1%",
    marginTop: "-14.1%",
  },
  textBox: {
    gap: 2,
  },
  title: {
    fontFamily: fonts.fontBody,
    fontSize: 16,
    color: colors.colorWhite,
  },
  description: {
    fontFamily: fonts.fontBody,
    fontSize: 10,
    lineHeight: 13,
    color: colors.colorGray,
  },
  priceText: {
    fontFamily: fonts.fontBody,
    fontSize: 7,
    color: colors.colorGreen,
  },
});
