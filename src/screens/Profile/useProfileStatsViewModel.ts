import { useEffect, useState } from 'react'
import { Q } from '@nozbe/watermelondb'

import {
    database,
    type CompletionRecord,
    type Event,
    type Habit,
    type TodoTask,
} from '../../database'
import { localDateKey } from '../../utils/normalizeLocalDate'

type CompletionStats = { completedHabits: number; completionDays: number }

export const useProfileStatsViewModel = (userId: string) => {
    const [habitIds, setHabitIds] = useState<string[] | null>(null)
    const [todoCount, setTodoCount] = useState<number | null>(null)
    const [eventCount, setEventCount] = useState<number | null>(null)
    const [taskCount, setTaskCount] = useState<number | null>(null)
    const [completionStats, setCompletionStats] =
        useState<CompletionStats | null>(null)

    useEffect(() => {
        setHabitIds(null)
        setTodoCount(null)
        setEventCount(null)
        setTaskCount(null)
        setCompletionStats(null)
        const habits = database
            .get<Habit>('habits')
            .query(Q.where('user_id', userId))
            .observe()
            .subscribe({
                next: records => setHabitIds(records.map(record => record.id)),
                error: () => setHabitIds(null),
            })
        const todos = database
            .get<TodoTask>('todo_tasks')
            .query(Q.where('user_id', userId))
            .observeCount(false)
            .subscribe({ next: setTodoCount, error: () => setTodoCount(null) })
        const events = database
            .get<Event>('events')
            .query(
                Q.where('user_id', userId),
                Q.where('conversion_origin', Q.notEq('schedule')),
            )
            .observeCount(false)
            .subscribe({
                next: setEventCount,
                error: () => setEventCount(null),
            })
        const tasks = database
            .get<Event>('events')
            .query(
                Q.where('user_id', userId),
                Q.where('conversion_origin', 'schedule'),
            )
            .observeCount(false)
            .subscribe({ next: setTaskCount, error: () => setTaskCount(null) })
        return () => {
            habits.unsubscribe()
            todos.unsubscribe()
            events.unsubscribe()
            tasks.unsubscribe()
        }
    }, [userId])

    useEffect(() => {
        setCompletionStats(null)
        if (!habitIds) return
        if (habitIds.length === 0) {
            setCompletionStats({ completedHabits: 0, completionDays: 0 })
            return
        }
        const subscription = database
            .get<CompletionRecord>('completion_records')
            .query(
                Q.where('habit_id', Q.oneOf(habitIds)),
                Q.where('status', 'completed'),
            )
            .observeWithColumns(['date', 'status'])
            .subscribe({
                next: records =>
                    setCompletionStats({
                        completedHabits: records.length,
                        completionDays: new Set(
                            records.map(record => localDateKey(record.date)),
                        ).size,
                    }),
                error: () => setCompletionStats(null),
            })
        return () => subscription.unsubscribe()
    }, [habitIds])

    return {
        habitCount: habitIds?.length ?? null,
        todoCount,
        eventCount,
        taskCount,
        ...completionStats,
    }
}
