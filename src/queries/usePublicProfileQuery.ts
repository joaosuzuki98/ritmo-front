import { useQuery } from '@tanstack/react-query'

import { friendsEndpoints } from '../services/endpoints/friends'

export const usePublicProfileQuery = (currentUserId: string, userId: string) =>
    useQuery({
        queryKey: ['publicProfile', currentUserId, userId],
        queryFn: () => friendsEndpoints.getProfile(userId),
        networkMode: 'always',
    })
