import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
  btnPrimary: {
    backgroundColor: colors.colorPrimaryHome,
    height: 47,
    width: "100%",
    maxWidth: 283,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  txtBtnPrimary: {
    textAlign: "center",
    fontSize: 15,
    fontFamily: fonts.fontButton,
    color: colors.colorWhite,
  },
});
