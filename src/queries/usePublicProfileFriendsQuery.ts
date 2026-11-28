import { useQuery } from '@tanstack/react-query'

import { friendsEndpoints } from '../services/endpoints/friends'

export const usePublicProfileFriendsQuery = (
    currentUserId: string,
    userId: string,
) =>
    useQuery({
        queryKey: ['publicProfileFriends', currentUserId, userId],
        queryFn: () => friendsEndpoints.listProfileFriends(userId),
        networkMode: 'always',
    })
