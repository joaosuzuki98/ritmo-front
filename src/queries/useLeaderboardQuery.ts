import { useQuery } from '@tanstack/react-query'
import { useIsFocused } from '@react-navigation/native'

import { API_BASE_URL } from '../constants/api'
import { synchronizeDatabase } from '../database/sync/synchronize'
import { leaderboardEndpoints } from '../services/endpoints/leaderboard'

export const useLeaderboardQuery = (userId: string, page: number) => {
    const isFocused = useIsFocused()
    return useQuery({
        queryKey: ['leaderboard', userId, page],
        queryFn: async () => {
            await synchronizeDatabase({ baseUrl: API_BASE_URL })
            return leaderboardEndpoints.list(page)
        },
        enabled: isFocused,
        networkMode: 'always',
        retry: false,
        staleTime: 0,
    })
}
