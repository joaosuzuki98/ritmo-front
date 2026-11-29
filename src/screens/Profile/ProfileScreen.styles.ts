import { StyleSheet } from 'react-native'

import { colors } from '../../styles/colors'
import { spacing } from '../../styles/spacing'
import { typography } from '../../styles/typography'

export const profileOverviewIconSize = typography.title.fontSize

export const profileScreenStyles = StyleSheet.create({
    content: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xl },
    identity: { alignItems: 'center', paddingTop: spacing.lg },
    avatarContainer: { position: 'relative' },
    mascotEditButton: {
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
        bottom: 0,
        right: -spacing.lg,
        width: spacing.touchTarget,
        height: spacing.touchTarget,
    },
    badgeContainer: {
        alignItems: 'flex-start',
        position: 'absolute',
        top: 0,
    },
    badge: { maxWidth: '100%' },
    identityText: {
        alignItems: 'center',
        marginTop: spacing.lg,
        position: 'relative',
    },
    name: {
        color: colors.text,
        fontFamily: typography.fontFamily,
        fontSize: typography.heading.fontSize,
    },
    handle: {
        color: colors.bottomBarMuted,
        fontFamily: typography.fontFamily,
        fontSize: typography.body.fontSize,
        marginTop: spacing.xxs,
    },
    editIcon: {
        alignItems: 'flex-end',
        bottom: 0,
        justifyContent: 'center',
        position: 'absolute',
        right: -(spacing.touchTarget / 2 + spacing.sm),
        top: 0,
        width: spacing.touchTarget / 2,
    },
    counts: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: spacing.xl,
    },
    count: { alignItems: 'center', flex: 1 },
    countValue: {
        color: colors.onboardingPurple,
        fontFamily: typography.semiboldFontFamily,
        fontSize: typography.heading.fontSize,
    },
    countLabel: {
        color: colors.text,
        fontFamily: typography.fontFamily,
        fontSize: typography.body.fontSize,
    },
    actions: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.xl },
    action: { flex: 1, width: undefined },
    outlineButton: {
        backgroundColor: 'transparent',
        borderColor: colors.accent,
        borderWidth: 2,
    },
    sectionTitle: {
        color: colors.text,
        fontFamily: typography.fontFamily,
        fontSize: typography.heading.fontSize,
        marginTop: spacing.xl,
    },
    overview: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        rowGap: spacing.xl,
        marginTop: spacing.xl,
    },
    overviewItem: { width: '50%' },
    overviewMain: { alignItems: 'center', flexDirection: 'row' },
    overviewValue: {
        color: colors.text,
        flex: 1,
        fontFamily: typography.semiboldFontFamily,
        fontSize: typography.title.fontSize,
        marginLeft: spacing.xs,
    },
    overviewLabel: {
        color: colors.bottomBarMuted,
        fontFamily: typography.fontFamily,
        fontSize: typography.body.fontSize,
        marginLeft: profileOverviewIconSize + spacing.xs,
    },
    sectionHeader: {
        alignItems: 'flex-end',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: spacing.md,
    },
    viewAll: { justifyContent: 'flex-end', minHeight: spacing.touchTarget },
    link: {
        color: colors.onboardingPurple,
        fontFamily: typography.fontFamily,
        fontSize: typography.body.fontSize,
    },
    friendRow: {
        alignItems: 'center',
        flexDirection: 'row',
        minHeight: spacing.touchTarget + spacing.sm,
    },
    friendRowContent: {
        alignItems: 'center',
        flex: 1,
        flexDirection: 'row',
        minHeight: spacing.touchTarget + spacing.sm,
    },
    friendHandle: {
        color: colors.textMuted,
        fontFamily: typography.fontFamily,
        fontSize: typography.body.fontSize,
        marginLeft: spacing.sm,
    },
    friendIdentity: { flex: 1, justifyContent: 'center' },
    friendName: {
        color: colors.white,
        fontFamily: typography.fontFamily,
        fontSize: typography.body.fontSize,
        marginLeft: spacing.sm,
    },
    invitationActions: { flexDirection: 'row', gap: spacing.md },
    invitationButton: {
        justifyContent: 'center',
        minHeight: spacing.touchTarget,
    },
    friendHabits: {
        color: colors.text,
        fontFamily: typography.fontFamily,
        fontSize: typography.body.fontSize,
    },
    accentText: { color: colors.onboardingPurple },
    comingSoon: {
        color: colors.onboardingPurple,
        fontFamily: typography.fontFamily,
        fontSize: typography.body.fontSize,
        marginVertical: spacing.xl,
        textAlign: 'center',
    },
    search: {
        alignItems: 'center',
        backgroundColor: colors.surfaceMuted,
        borderRadius: spacing.sm,
        flexDirection: 'row',
        marginVertical: spacing.md,
        paddingHorizontal: spacing.md,
    },
    searchInput: {
        color: colors.text,
        flex: 1,
        fontFamily: typography.fontFamily,
        fontSize: typography.body.fontSize,
        marginLeft: spacing.sm,
        minHeight: spacing.touchTarget,
    },
    empty: {
        color: colors.textMuted,
        fontFamily: typography.fontFamily,
        marginTop: spacing.lg,
        textAlign: 'center',
    },
    editForm: { gap: spacing.md, paddingVertical: spacing.lg },
    editHelp: {
        color: colors.textMuted,
        fontFamily: typography.fontFamily,
        fontSize: typography.body.fontSize,
    },
    editError: {
        color: colors.danger,
        fontFamily: typography.fontFamily,
        fontSize: typography.body.fontSize,
    },
})
