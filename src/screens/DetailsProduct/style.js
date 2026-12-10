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
    paddingBottom: 24,
  },
  topHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 25,
    paddingTop: 10,
    paddingBottom: 10,
  },
  iconCard: {
    width: 45,
    height: 45,
    backgroundColor: colors.colorSurface,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  heroImage: {
    width: "100%",
    height: 280,
  },
  detailsSheet: {
    backgroundColor: colors.colorBackground,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    marginTop: -21,
    paddingTop: 21,
    paddingHorizontal: 20,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  title: {
    flex: 1,
    fontFamily: fonts.fontTitle,
    fontSize: 28,
    color: colors.colorWhite,
  },
  price: {
    fontFamily: fonts.fontBody,
    fontSize: 24,
    color: colors.colorAccent,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 4,
    marginBottom: 10,
  },
  ratingText: {
    fontFamily: fonts.fontRegular,
    fontSize: 10,
    color: colors.colorGray,
  },
  description: {
    fontFamily: fonts.fontBody,
    fontSize: 15,
    lineHeight: 22,
    color: colors.colorGray,
    marginBottom: 18,
  },
  sectionLabel: {
    fontFamily: fonts.fontBody,
    fontSize: 15,
    color: colors.colorWhite,
    marginBottom: 10,
  },
  optionsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 20,
  },
  addonsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  optionChip: {
    minWidth: 96,
    height: 36,
    backgroundColor: colors.colorBackground,
    borderWidth: 1,
    borderColor: colors.colorGray,
    borderRadius: 10,
    paddingHorizontal: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  optionChipActive: {
    backgroundColor: colors.colorAccent,
    borderColor: colors.colorAccent,
  },
  optionText: {
    fontFamily: fonts.fontBody,
    fontSize: 15,
    color: colors.colorWhite,
  },
  optionTextActive: {
    color: colors.colorSurface,
  },
  footer: {
    height: 91,
    backgroundColor: colors.colorFooter,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 28,
  },
  addButton: {
    width: 198,
    height: 45,
    backgroundColor: colors.colorSecondary2,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonText: {
    fontFamily: fonts.fontBody,
    fontSize: 15,
    color: colors.colorWhite,
  },
});
