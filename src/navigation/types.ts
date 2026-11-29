import type { NavigatorScreenParams } from '@react-navigation/native'
import type { WeekDay } from '../constants/weekDays'
import type { Friend } from '../services/endpoints/friends'

export type AppTabParamList = {
    Habits: { weekDay?: WeekDay } | undefined
    Schedule: undefined
    Reminders: undefined
    Todo: undefined
    Settings: undefined
    Profile: undefined
}

export type RootParamList = {
    Main: NavigatorScreenParams<AppTabParamList>
    StartYourDay: undefined
    AskTheStars: { habitId?: string; mode?: 'weeklyLoad' } | undefined
    Leaderboard: undefined
    Shop: undefined
    UserProfile: { user: Friend }
}
