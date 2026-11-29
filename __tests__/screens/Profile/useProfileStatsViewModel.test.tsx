import { act, create } from 'react-test-renderer'
import type { ReactTestRenderer } from 'react-test-renderer'
import { database } from '../../../src/database'
import { useProfileStatsViewModel } from '../../../src/screens/Profile/useProfileStatsViewModel'

jest.mock('../../../src/database', () => ({ database: { get: jest.fn() } }))

describe('profile local statistics', () => {
    let renderer: ReactTestRenderer
    let stats: ReturnType<typeof useProfileStatsViewModel>
    const observers: Record<
        string,
        { next: (value: never) => void; error: () => void }
    > = {}
    const unsubscribes: jest.Mock[] = []
    const queries: Record<string, jest.Mock> = {}
    const Harness = ({ userId }: { userId: string }) => {
        stats = useProfileStatsViewModel(userId)
        return null
    }
    beforeEach(() => {
        jest.useFakeTimers().setSystemTime(new Date(2026, 0, 4, 12))
        jest.clearAllMocks()
        for (const key of Object.keys(observers)) delete observers[key]
        unsubscribes.length = 0
        let eventQueryCount = 0
        jest.mocked(database.get).mockImplementation((table: string) => {
            const key =
                table === 'events' ? `events${eventQueryCount++ % 2}` : table
            const subscribe = (observer: (typeof observers)[string]) => {
                observers[key] = observer
                const unsubscribe = jest.fn()
                unsubscribes.push(unsubscribe)
                return { unsubscribe }
            }
            const query = jest.fn(() => ({
                observe: () => ({ subscribe }),
                observeCount: () => ({ subscribe }),
                observeWithColumns: () => ({ subscribe }),
            }))
            queries[key] = query
            return { query } as never
        })
    })
    afterEach(() => {
        act(() => renderer?.unmount())
        jest.useRealTimers()
    })

    it('updates counts and the current streak from observed local data', () => {
        act(() => {
            renderer = create(<Harness userId="user-1" />)
        })
        act(() => {
            observers.habits.next([{ id: 'h1' }, { id: 'h2' }] as never)
            observers.todo_tasks.next(3 as never)
            observers.events0.next(4 as never)
            observers.events1.next(5 as never)
        })
        act(() => {
            observers.completion_records.next([
                { date: new Date(2026, 0, 1) },
                { date: new Date(2026, 0, 1, 12) },
                { date: new Date(2026, 0, 3) },
            ] as never)
        })
        expect(stats).toEqual({
            habitCount: 2,
            todoCount: 3,
            eventCount: 4,
            taskCount: 5,
            completedHabits: 3,
            dayStreak: 1,
        })
        act(() =>
            observers.completion_records.next([
                { date: new Date(2026, 0, 3) },
            ] as never),
        )
        expect(stats.dayStreak).toBe(1)
        expect(stats.completedHabits).toBe(1)
        expect(queries.habits).toHaveBeenCalledWith(
            expect.objectContaining({
                left: 'user_id',
                comparison: expect.objectContaining({
                    right: expect.objectContaining({ value: 'user-1' }),
                }),
            }),
        )
    })

    it('clears statistics on errors and resets completion counts when no habits remain', () => {
        act(() => {
            renderer = create(<Harness userId="user-1" />)
        })
        act(() => observers.habits.next([] as never))
        expect(stats.dayStreak).toBe(0)
        act(() => observers.todo_tasks.error())
        expect(stats.todoCount).toBeNull()
        act(() => renderer.unmount())
        expect(
            unsubscribes.every(
                unsubscribe => unsubscribe.mock.calls.length === 1,
            ),
        ).toBe(true)
    })
})
