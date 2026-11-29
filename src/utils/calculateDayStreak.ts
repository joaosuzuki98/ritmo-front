import { localDateKey, normalizeLocalDate } from './normalizeLocalDate'

export const calculateDayStreak = (
    dates: readonly Date[],
    now = new Date(),
) => {
    const completedDays = new Set(dates.map(localDateKey))
    const cursor = normalizeLocalDate(now)
    if (!completedDays.has(localDateKey(cursor)))
        cursor.setDate(cursor.getDate() - 1)

    let streak = 0
    while (completedDays.has(localDateKey(cursor))) {
        streak += 1
        cursor.setDate(cursor.getDate() - 1)
    }
    return streak
}
