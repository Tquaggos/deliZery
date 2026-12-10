import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.colorBackground,
  },
  scrollView: {
    flex: 1,
  },
  containerHomeScreen: {
    backgroundColor: colors.colorBackground,
    paddingBottom: 20,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 31,
    paddingTop: 12,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    width: 249,
    height: 31,
    backgroundColor: colors.colorSurface,
    borderRadius: 10,
    paddingHorizontal: 10,
    gap: 12,
    marginTop: 6,
    marginBottom: 14,
  },
  searchInput: {
    flex: 1,
    fontFamily: fonts.fontBody,
    fontSize: 15,
    color: colors.colorWhite,
    paddingVertical: 0,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 34,
    marginTop: 15,
    marginBottom: 20,
  },
  sectionTitle: {
    fontFamily: fonts.fontBody,
    fontSize: 15,
    color: colors.colorWhite,
  },
  seeAllText: {
    fontFamily: fonts.fontBody,
    fontSize: 12,
    color: colors.colorTertiary3,
  },
  categoriesWrapper: {
    paddingHorizontal: 34,
    gap: 15,
    position: "relative",
  },
  verticalDivider: {
    position: "absolute",
    left: "50%",
    top: 8,
    bottom: 8,
    width: 1,
    backgroundColor: colors.colorGray,
    opacity: 0.45,
  },
  categoriesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
