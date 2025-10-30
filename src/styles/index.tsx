import {StyleSheet} from 'react-native';
import {
  BORDER_RADIUS,
  COLORS,
  ICON_SIZES,
  SHADOWS,
  SPACING,
  TYPOGRAPHY,
} from '../constants';

export const SettingScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  title: {
    ...TYPOGRAPHY.largeTitle,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
    color: COLORS.textPrimary,
  },
  // Connection Cards
  connectCard: {
    backgroundColor: COLORS.surface,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.xxl,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.xl,
    ...SHADOWS.medium,
  },
  connectHeader: {
    alignItems: 'center',
  },
  disconnectedIcon: {
    width: ICON_SIZES.xxl,
    height: ICON_SIZES.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BORDER_RADIUS.round,
    backgroundColor: COLORS.warningLight,
    marginBottom: SPACING.lg,
  },
  connectTitle: {
    ...TYPOGRAPHY.title2,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  connectSubtitle: {
    ...TYPOGRAPHY.subtext,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  connectButtonWrapper: {
    marginTop: SPACING.xl,
    alignItems: 'center',
  },
  connectedCard: {
    backgroundColor: COLORS.surface,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.xxl,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    ...SHADOWS.medium,
  },
  connectedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  connectedIcon: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BORDER_RADIUS.xl,
    backgroundColor: COLORS.successLight,
    marginRight: SPACING.md,
  },
  connectedInfo: {
    flex: 1,
  },
  connectedTitle: {
    ...TYPOGRAPHY.heading,
    color: COLORS.textPrimary,
  },
  connectedSubtitle: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  // Sections
  section: {
    marginBottom: SPACING.xxl,
  },
  sectionTitle: {
    ...TYPOGRAPHY.captionBold,
    color: COLORS.textSecondary,
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.sm,
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: COLORS.surface,
    marginHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    overflow: 'hidden',
    ...SHADOWS.small,
  },
  // Setting Items
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: SPACING.lg,
    minHeight: 56,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: ICON_SIZES.lg,
    height: ICON_SIZES.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.primaryLight,
    marginRight: SPACING.md,
  },
  settingTitle: {
    ...TYPOGRAPHY.heading,
    color: COLORS.textPrimary,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: SPACING.md,
  },
  settingValue: {
    ...TYPOGRAPHY.subtext,
    marginRight: SPACING.sm,
    maxWidth: 150,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.divider,
    marginLeft: 60,
  },
  // Footer
  footer: {
    alignItems: 'center',
    paddingVertical: SPACING.xxxl,
    paddingBottom: SPACING.huge + SPACING.sm,
  },
  footerText: {
    ...TYPOGRAPHY.subtextBold,
    color: COLORS.textTertiary,
  },
  footerSubtext: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textDisabled,
    marginTop: SPACING.xs,
  },
});

export const ChartScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  // Header
  header: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    ...SHADOWS.small,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.xl,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  headerTitle: {
    ...TYPOGRAPHY.heading,
    color: COLORS.textPrimary,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: BORDER_RADIUS.xs,
    marginRight: 6,
  },
  statusText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },
  // Chat Area
  chatContainer: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xxxl,
  },
  emptyTitle: {
    ...TYPOGRAPHY.title3,
    color: COLORS.textTertiary,
    marginTop: SPACING.lg,
  },
  emptySubtitle: {
    ...TYPOGRAPHY.subtext,
    color: COLORS.textDisabled,
    marginTop: SPACING.sm,
    textAlign: 'center',
  },
  messagesList: {
    flex: 1,
  },
  messagesContent: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  messageContainer: {
    marginVertical: SPACING.xs,
    maxWidth: '80%',
  },
  myMessageContainer: {
    alignSelf: 'flex-end',
  },
  theirMessageContainer: {
    alignSelf: 'flex-start',
  },
  messageBubble: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: BORDER_RADIUS.lg + 2,
    ...SHADOWS.small,
  },
  myMessage: {
    backgroundColor: COLORS.primary,
    borderBottomRightRadius: BORDER_RADIUS.xs,
  },
  theirMessage: {
    backgroundColor: COLORS.surface,
    borderBottomLeftRadius: BORDER_RADIUS.xs,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 20,
    color: COLORS.textOnSurface,
  },
  myMessageText: {
    color: COLORS.textOnPrimary,
  },
  messageFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.xs,
    gap: SPACING.xs,
  },
  timestamp: {
    ...TYPOGRAPHY.small,
    color: COLORS.textTertiary,
  },
  myTimestamp: {
    color: '#ffffff99',
  },
  statusIcon: {
    marginLeft: SPACING.xs,
  },
  // Input Area
  inputContainer: {
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.xxl,
    paddingHorizontal: SPACING.xs,
    paddingVertical: SPACING.xs,
  },
  input: {
    flex: 1,
    fontSize: 15,
    lineHeight: 20,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    maxHeight: 100,
    color: COLORS.textPrimary,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.xl,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: SPACING.xs,
  },
  sendButtonDisabled: {
    backgroundColor: '#ccc',
  },
});

export const AccountScreenStyles = StyleSheet.create({
  container: {flex: 1, padding: SPACING.lg},
  title: {...TYPOGRAPHY.title2, marginBottom: SPACING.md},
  center: {flex: 1, alignItems: 'center', justifyContent: 'center'},
  info: {...TYPOGRAPHY.body, marginBottom: SPACING.md},
  infoBox: {
    padding: SPACING.md,
    backgroundColor: COLORS.surfaceDark,
    borderRadius: BORDER_RADIUS.sm,
  },
  label: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: SPACING.sm,
  },
  value: {...TYPOGRAPHY.body, color: COLORS.textOnSurface},
  address: {color: COLORS.primary, textDecorationLine: 'underline'},
  tokenAddress: {
    fontSize: 10,
    color: COLORS.textTertiary,
    marginTop: SPACING.xs,
  },
  headerCard: {
    flexDirection: 'row',
    padding: SPACING.lg,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
    ...SHADOWS.small,
  },
  headerLeft: {flexDirection: 'row', alignItems: 'center', flex: 1},
  headerLeftText: {marginLeft: SPACING.md},
  avatar: {
    width: ICON_SIZES.xl,
    height: ICON_SIZES.xl,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BORDER_RADIUS.xxl,
    backgroundColor: COLORS.primaryLight,
  },
  headerLabel: {...TYPOGRAPHY.caption, color: COLORS.textSecondary},
  headerBalance: {...TYPOGRAPHY.title3, marginTop: SPACING.xs},
  headerActions: {marginLeft: SPACING.md},
  smallBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallBtnMargin: {marginBottom: SPACING.sm},
  smallBtnText: {color: COLORS.textOnPrimary, fontWeight: '600'},
  iconLabel: {marginLeft: SPACING.sm},
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: BORDER_RADIUS.sm,
  },
  buttonText: {color: COLORS.textOnPrimary, fontWeight: '600'},
  buttonMarginTop: {marginTop: SPACING.md},
  historySection: {
    marginTop: SPACING.xl,
    flex: 1,
  },
});

export const TransactionHistoryStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  title: {
    ...TYPOGRAPHY.title2,
    color: COLORS.textPrimary,
  },
  refreshButton: {
    padding: SPACING.xs,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: SPACING.xxxl + SPACING.sm,
  },
  loadingText: {
    marginTop: SPACING.md,
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },
  loadingSubtext: {
    marginTop: SPACING.xs,
    ...TYPOGRAPHY.caption,
    color: COLORS.textTertiary,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: SPACING.xxxl + SPACING.xxl + SPACING.md,
    paddingHorizontal: SPACING.xxxl,
  },
  emptyIconContainer: {
    width: 100,
    height: 100,
    borderRadius: BORDER_RADIUS.round,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.lg,
  },
  emptyTitle: {
    ...TYPOGRAPHY.title2,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  emptyText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textTertiary,
    lineHeight: 20,
    textAlign: 'center',
  },
  retryButton: {
    marginTop: SPACING.xl,
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xxl,
    borderRadius: BORDER_RADIUS.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    ...SHADOWS.button,
  },
  retryButtonText: {
    ...TYPOGRAPHY.bodyBold,
    color: '#fff',
  },
  listContainer: {
    paddingBottom: SPACING.lg,
  },
  txItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.sm,
    ...SHADOWS.small,
  },
  txLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  txIcon: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.xl,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  txIconSend: {
    backgroundColor: COLORS.errorLight,
  },
  txIconReceive: {
    backgroundColor: COLORS.successLight,
  },
  txInfo: {
    flex: 1,
  },
  txTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  txType: {
    ...TYPOGRAPHY.bodyBold,
    color: COLORS.textPrimary,
    marginRight: SPACING.sm,
  },
  pendingBadge: {
    backgroundColor: COLORS.warningLight,
    paddingHorizontal: SPACING.xs + 2,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.xs,
  },
  pendingText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.warning,
  },
  failedBadge: {
    backgroundColor: COLORS.errorLight,
    paddingHorizontal: SPACING.xs + 2,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.xs,
  },
  failedText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.error,
  },
  txAddress: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    fontFamily: 'monospace',
    marginBottom: 2,
  },
  txDate: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textTertiary,
  },
  txRight: {
    alignItems: 'flex-end',
  },
  txAmount: {
    ...TYPOGRAPHY.bodyBold,
    marginBottom: SPACING.xs,
  },
  txAmountSend: {
    color: COLORS.error,
  },
  txAmountReceive: {
    color: COLORS.success,
  },
});

export const SendModelStyles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  container: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
    padding: SPACING.xl,
    maxHeight: '90%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  title: {
    ...TYPOGRAPHY.title1,
    color: COLORS.textOnSurface,
  },
  balanceInfo: {
    backgroundColor: COLORS.primaryLight,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.xl,
  },
  balanceLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  balanceAmount: {
    ...TYPOGRAPHY.title2,
    color: COLORS.primary,
  },
  inputGroup: {
    marginBottom: SPACING.xl,
  },
  label: {
    ...TYPOGRAPHY.subtextBold,
    color: COLORS.textOnSurface,
    marginBottom: SPACING.sm,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  maxButton: {
    ...TYPOGRAPHY.captionBold,
    color: COLORS.primary,
  },
  input: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 14,
    ...TYPOGRAPHY.body,
    color: COLORS.textOnSurface,
    fontFamily: 'monospace',
  },
  amountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 14,
  },
  amountInput: {
    flex: 1,
    fontSize: 24,
    fontWeight: '600',
    color: COLORS.textOnSurface,
    paddingVertical: 14,
  },
  currency: {
    ...TYPOGRAPHY.heading,
    color: COLORS.textSecondary,
    marginLeft: SPACING.sm,
  },
  feeContainer: {
    backgroundColor: COLORS.surfaceDark,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.lg,
  },
  feeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  feeLabel: {
    ...TYPOGRAPHY.subtext,
    color: COLORS.textSecondary,
  },
  feeValue: {
    ...TYPOGRAPHY.subtext,
    color: COLORS.textOnSurface,
  },
  feeTotalValue: {
    ...TYPOGRAPHY.heading,
    color: COLORS.textOnSurface,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryLight,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    marginBottom: SPACING.md,
    gap: SPACING.sm,
  },
  statusSuccess: {
    backgroundColor: COLORS.successLight,
  },
  statusText: {
    flex: 1,
    ...TYPOGRAPHY.caption,
    color: COLORS.primary,
  },
  statusTextSuccess: {
    color: COLORS.success,
  },
  warning: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.errorLight,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    borderWidth: 1,
    borderColor: '#ffcccb',
    gap: SPACING.sm,
    marginBottom: SPACING.xl,
  },
  warningText: {
    flex: 1,
    ...TYPOGRAPHY.caption,
    color: COLORS.error,
    lineHeight: 18,
  },
  sendButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.md,
    gap: SPACING.sm,
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
  sendButtonText: {
    ...TYPOGRAPHY.heading,
    color: COLORS.textOnPrimary,
  },
  cancelButton: {
    alignItems: 'center',
    padding: SPACING.lg,
  },
  cancelButtonText: {
    ...TYPOGRAPHY.heading,
    color: COLORS.textSecondary,
  },
});

export const ReceiveModelStyles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  container: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
    padding: SPACING.xl,
    maxHeight: '90%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xxl,
  },
  title: {
    ...TYPOGRAPHY.title1,
    color: COLORS.textOnSurface,
  },
  qrContainer: {
    alignItems: 'center',
    marginBottom: SPACING.xxl,
  },
  qrWrapper: {
    padding: SPACING.xl,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.large,
    marginBottom: SPACING.md,
  },
  hint: {
    ...TYPOGRAPHY.subtext,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  addressContainer: {
    marginBottom: SPACING.xl,
  },
  label: {
    ...TYPOGRAPHY.captionBold,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  addressBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  address: {
    flex: 1,
    ...TYPOGRAPHY.subtext,
    color: COLORS.textOnSurface,
    fontFamily: 'monospace',
    marginRight: SPACING.sm,
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 10,
    gap: SPACING.sm,
  },
  buttonPrimary: {
    backgroundColor: COLORS.primary,
  },
  buttonSecondary: {
    backgroundColor: COLORS.primaryLight,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  buttonText: {
    ...TYPOGRAPHY.heading,
    color: COLORS.textOnPrimary,
  },
  buttonTextSecondary: {
    color: COLORS.primary,
  },
  warning: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.warningLight,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    borderWidth: 1,
    borderColor: '#ffe0b2',
    gap: SPACING.sm,
  },
  warningText: {
    flex: 1,
    ...TYPOGRAPHY.caption,
    color: COLORS.warning,
    lineHeight: 18,
  },
});

export const ErrorBoundaryStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xxxl,
    backgroundColor: COLORS.background,
  },
  title: {
    ...TYPOGRAPHY.title1,
    color: COLORS.error,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  message: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.xl,
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.sm,
  },
  buttonText: {
    ...TYPOGRAPHY.bodyBold,
    color: '#fff',
  },
});
