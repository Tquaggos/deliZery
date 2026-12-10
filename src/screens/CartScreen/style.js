import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";
import { fonts } from "../../themes/fonts";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.colorBackground,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  backButton: {
    width: 45,
    height: 45,
    backgroundColor: colors.colorSurface,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontFamily: fonts.fontBody,
    fontSize: 20,
    color: colors.colorWhite,
  },
  homeButton: {
    width: 45,
    height: 45,
    alignItems: "center",
    justifyContent: "center",
  },
  itemsScroll: {
    flex: 1,
  },
  itemsContainer: {
    paddingBottom: 24,
    gap: 32,
  },
  cartItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    gap: 14,
  },
  burgerThumb: {
    width: 70,
    height: 52,
    borderRadius: 10,
  },
  acaiThumbWrapper: {
    width: 59,
    height: 52,
    borderRadius: 10,
    overflow: "hidden",
    marginRight: 11,
  },
  acaiThumb: {
    width: "100%",
    height: "114.1%",
    marginTop: "-14.1%",
  },
  itemInfo: {
    flex: 1,
    gap: 2,
  },
  itemTitle: {
    fontFamily: fonts.fontBody,
    fontSize: 15,
    color: colors.colorWhite,
  },
  itemMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  itemSubtitle: {
    fontFamily: fonts.fontBody,
    fontSize: 12,
    color: colors.colorGray,
  },
  itemPrice: {
    fontFamily: fonts.fontBody,
    fontSize: 10,
    color: colors.colorAccent,
  },
  couponBanner: {
    backgroundColor: colors.colorSecondaryDark,
    height: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 28,
    marginTop: 32,
  },
  couponLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  couponIconRotated: {
    transform: [{ rotate: "-100.89deg" }],
  },
  couponText: {
    fontFamily: fonts.fontBody,
    fontSize: 12,
    color: colors.colorWhite,
  },
  couponRemove: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  couponRemoveText: {
    fontFamily: fonts.fontBody,
    fontSize: 12,
    color: colors.colorTertiary3,
  },
  summaryFooter: {
    backgroundColor: colors.colorFooter,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 20,
    gap: 10,
  },
  summaryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  summaryLabel: {
    fontFamily: fonts.fontBody,
    fontSize: 12,
    color: colors.colorGray,
  },
  summaryValue: {
    fontFamily: fonts.fontBody,
    fontSize: 12,
    color: colors.colorGray,
  },
  divider: {
    height: 1,
    backgroundColor: colors.colorGray,
    opacity: 0.4,
    marginVertical: 4,
  },
  totalRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  totalLabel: {
    fontFamily: fonts.fontBody,
    fontSize: 24,
    color: colors.colorWhite,
  },
  totalValue: {
    fontFamily: fonts.fontBody,
    fontSize: 24,
    color: colors.colorWhite,
  },
  checkoutButton: {
    width: "100%",
    maxWidth: 318,
    height: 45,
    alignSelf: "center",
    backgroundColor: colors.colorSecondary2,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  checkoutButtonText: {
    fontFamily: fonts.fontBody,
    fontSize: 15,
    color: colors.colorWhite,
  },
});
