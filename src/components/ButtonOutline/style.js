import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
  btnOutline: {
    borderWidth: 2,
    borderColor: colors.colorSecondary,
    borderRadius: 10,
    height: 47,
    width: "100%",
    maxWidth: 283,
    alignItems: "center",
    justifyContent: "center",
  },
  txtBtnOutline: {
    color: colors.colorWhite,
    fontSize: 15,
    fontFamily: fonts.fontButton,
    textAlign: "center",
  },
});
