import { StyleSheet } from 'react-native'

import { colors } from '../../styles/colors'
import { spacing } from '../../styles/spacing'
import { typography } from '../../styles/typography'

export const profileScreenStyles = StyleSheet.create({
    content: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xl },
    identity: { alignItems: 'center', paddingTop: spacing.lg },
    avatarContainer: { position: 'relative' },
    badge: {
        backgroundColor: colors.accent,
        borderRadius: spacing.lg,
        left: '100%',
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xs,
        position: 'absolute',
        top: 0,
    },
    badgeText: { color: colors.text, fontFamily: typography.fontFamily },
    name: {
        color: colors.text,
        fontFamily: typography.fontFamily,
        fontSize: typography.heading.fontSize,
        marginTop: spacing.lg,
    },
    handle: {
        color: colors.bottomBarMuted,
        fontFamily: typography.fontFamily,
        fontSize: typography.body.fontSize,
        marginTop: spacing.xxs,
    },
    handleRow: { alignItems: 'center', flexDirection: 'row', gap: spacing.sm },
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
    overviewItem: { flexDirection: 'row', width: '50%' },
    overviewText: { flex: 1, marginLeft: spacing.xs },
    overviewValue: {
        color: colors.text,
        fontFamily: typography.semiboldFontFamily,
        fontSize: typography.title.fontSize,
    },
    overviewLabel: {
        color: colors.bottomBarMuted,
        fontFamily: typography.fontFamily,
        fontSize: typography.body.fontSize,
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
    friendHandle: {
        color: colors.text,
        flex: 1,
        fontFamily: typography.fontFamily,
        fontSize: typography.body.fontSize,
        marginLeft: spacing.sm,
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
})
