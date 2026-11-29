import { calculateDayStreak } from '../../src/utils/calculateDayStreak'

describe('calculateDayStreak', () => {
    const today = new Date(2026, 2, 10, 12)
    it('counts consecutive days once, allowing today to be incomplete', () => {
        expect(
            calculateDayStreak(
                [
                    new Date(2026, 2, 9),
                    new Date(2026, 2, 9, 14),
                    new Date(2026, 2, 8),
                    new Date(2026, 2, 6),
                ],
                today,
            ),
        ).toBe(2)
    })
    it('returns zero after a missed day or for future records', () => {
        expect(
            calculateDayStreak(
                [new Date(2026, 2, 8), new Date(2026, 2, 11)],
                today,
            ),
        ).toBe(0)
    })
})
