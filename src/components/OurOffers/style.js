import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
  scrollContent: {
    gap: 20,
    paddingHorizontal: 26,
  },
  offerCardBurger: {
    width: 350,
    height: 197,
    backgroundColor: colors.colorBackground,
    borderWidth: 1,
    borderColor: colors.colorSecondaryDark,
    borderRadius: 10,
    overflow: "hidden",
    justifyContent: "center",
  },
  ellipseWrapper: {
    position: "absolute",
    left: 65,
    top: -68,
  },
  burgerTextGroup: {
    paddingLeft: 20,
    paddingVertical: 20,
    width: 215,
    zIndex: 2,
  },
  offerDiscount: {
    fontFamily: fonts.fontRegular,
    fontSize: 12,
    color: colors.colorWhite,
    marginBottom: 12,
  },
  offerTitle: {
    fontFamily: fonts.fontTitle,
    fontSize: 22,
    color: colors.colorWhite,
    marginBottom: 16,
  },
  offerButton: {
    backgroundColor: colors.colorSecondary,
    borderRadius: 30,
    height: 35,
    width: 112,
    alignItems: "center",
    justifyContent: "center",
  },
  offerButtonText: {
    fontFamily: fonts.fontTitle,
    fontSize: 12,
    color: colors.colorWhite,
  },
  burgerImage: {
    position: "absolute",
    right: -12,
    bottom: 6,
    width: 194,
    height: 109,
  },
  offerCardAcai: {
    width: 350,
    height: 197,
    backgroundColor: colors.colorBlack,
    borderWidth: 1,
    borderColor: colors.colorCardPurple,
    borderRadius: 10,
    overflow: "hidden",
  },
  acaiBannerImage: {
    width: "106%",
    height: "117%",
    marginLeft: "-3%",
    marginTop: "-8%",
  },
  offerCardMango: {
    width: 350,
    height: 194,
    backgroundColor: colors.colorBlack,
    borderWidth: 1,
    borderColor: colors.colorPrimary,
    borderRadius: 10,
    overflow: "hidden",
  },
  mangoBannerImage: {
    width: "104%",
    height: "112%",
    marginLeft: "-2%",
    marginTop: "-5%",
  },
});
