import type { User } from '../../database'

const experiencePerCompletion = 10

export const prepareHabitExperienceUpdate = (user: User, change: number) =>
    user.prepareUpdate(record => {
        record.totalPoints = Math.max(
            0,
            record.totalPoints + change * experiencePerCompletion,
        )
    })
