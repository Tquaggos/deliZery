import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
  containerStartScreen: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 140,
    paddingBottom: 90,
    paddingHorizontal: 26,
  },
  heroSection: {
    width: "100%",
    alignItems: "center",
  },
  logoWrapper: {
    width: 260,
    height: 197,
    overflow: "hidden",
    marginBottom: 30,
  },
  logoImage: {
    position: "absolute",
    width: 322,
    height: 322,
    left: -33,
    top: -54,
  },
  textTitle: {
    color: colors.colorWhite,
    fontFamily: fonts.fontTitle,
    fontSize: 30,
    textAlign: "center",
    marginBottom: 20,
  },
  textWelcome: {
    color: colors.colorGray,
    fontFamily: fonts.fontBody,
    fontSize: 15,
    lineHeight: 22,
    textAlign: "left",
    alignSelf: "stretch",
  },
  actionsSection: {
    width: "100%",
    alignItems: "center",
    gap: 20,
  },
  forgotButton: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  forgotText: {
    color: colors.colorAccent,
    fontFamily: fonts.fontButton,
    fontSize: 15,
    textAlign: "center",
  },
});
