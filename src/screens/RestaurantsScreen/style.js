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
  container: {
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
    marginBottom: 20,
  },
  searchInput: {
    flex: 1,
    fontFamily: fonts.fontBody,
    fontSize: 15,
    color: colors.colorWhite,
    paddingVertical: 0,
  },
  heroImage: {
    width: "100%",
    height: 290,
  },
  sheetContainer: {
    backgroundColor: colors.colorBackground,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    marginTop: -14,
    paddingTop: 30,
    paddingHorizontal: 16,
    gap: 20,
  },
  selectedLocationBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.colorWhite,
    borderRadius: 10,
    height: 37,
    paddingHorizontal: 8,
    gap: 10,
  },
  selectedLocationText: {
    flex: 1,
    fontFamily: fonts.fontBody,
    fontSize: 13,
    color: colors.colorBlack,
  },
  branchCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.colorTertiary,
    borderWidth: 1,
    borderColor: colors.colorGray,
    borderRadius: 15,
    height: 106,
    paddingHorizontal: 12,
    gap: 10,
  },
  branchImage: {
    width: 94,
    height: 94,
    borderRadius: 20,
  },
  branchInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 6,
  },
  branchAddress: {
    flex: 1,
    fontFamily: fonts.fontBody,
    fontSize: 13,
    color: colors.colorWhite,
  },
});
