import { database } from '../../../src/database'
import {
    recordHabitCompletionLocally,
    undoHabitCompletionLocally,
} from '../../../src/screens/HabitsDashboard/completionPersistence'

jest.mock('../../../src/database', () => ({
    database: { get: jest.fn(), write: jest.fn(), batch: jest.fn() },
}))

type RecordData = {
    habitId: string
    date: Date
    status: string
    updatedAt?: Date
    prepareUpdate: (fn: (record: RecordData) => void) => RecordData
    prepareMarkAsDeleted: () => RecordData
}

describe('habit completion experience', () => {
    const date = new Date(2026, 10, 28, 10)
    let records: RecordData[]
    let user: {
        totalPoints: number
        prepareUpdate: (fn: (record: typeof user) => void) => typeof user
    }

    beforeEach(() => {
        records = []
        user = {
            totalPoints: 0,
            prepareUpdate: fn => {
                fn(user)
                return user
            },
        }
        const makeRecord = (): RecordData => {
            const record: RecordData = {
                habitId: '',
                date,
                status: '',
                prepareUpdate: fn => {
                    fn(record)
                    return record
                },
                prepareMarkAsDeleted: () => {
                    records = records.filter(item => item !== record)
                    return record
                },
            }
            return record
        }
        jest.mocked(database.get).mockImplementation((table: string) => {
            if (table === 'users') return { find: async () => user } as never
            if (table === 'habits')
                return {
                    find: async () => ({
                        userId: 'user-1',
                        status: 'active',
                        frequencyType: 'daily',
                    }),
                } as never
            if (table === 'completion_records')
                return {
                    query: () => ({ fetch: async () => records }),
                    prepareCreate: (fn: (record: RecordData) => void) => {
                        const record = makeRecord()
                        fn(record)
                        records.push(record)
                        return record
                    },
                } as never
            return { query: () => ({ fetch: async () => [] }) } as never
        })
        jest.mocked(database.write).mockImplementation(async action =>
            action({} as never),
        )
        jest.mocked(database.batch).mockResolvedValue(undefined)
    })

    it('awards once, reverses on undo, and awards again on recompletion', async () => {
        await recordHabitCompletionLocally('user-1', 'habit-1', date, date)
        expect(user.totalPoints).toBe(10)
        await recordHabitCompletionLocally('user-1', 'habit-1', date, date)
        expect(user.totalPoints).toBe(10)
        await undoHabitCompletionLocally('user-1', 'habit-1', date)
        expect(user.totalPoints).toBe(0)
        await undoHabitCompletionLocally('user-1', 'habit-1', date)
        expect(user.totalPoints).toBe(0)
        await recordHabitCompletionLocally('user-1', 'habit-1', date, date)
        expect(user.totalPoints).toBe(10)
    })

    it('keeps experience from another day when undoing a completion', async () => {
        const nextDay = new Date(2026, 10, 29, 10)
        await recordHabitCompletionLocally('user-1', 'habit-1', date, date)
        await recordHabitCompletionLocally(
            'user-1',
            'habit-1',
            nextDay,
            nextDay,
        )
        expect(user.totalPoints).toBe(20)
        await undoHabitCompletionLocally('user-1', 'habit-1', date)
        expect(user.totalPoints).toBe(10)
    })
})
