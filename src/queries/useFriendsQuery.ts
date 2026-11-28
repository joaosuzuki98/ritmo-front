import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { friendsEndpoints } from '../services/endpoints/friends'

export const useFriendsQuery = (userId: string) => {
    const queryClient = useQueryClient()
    const key = ['friends', userId] as const
    const friends = useQuery({
        queryKey: [...key, 'list'],
        queryFn: friendsEndpoints.listFriends,
        networkMode: 'always',
        refetchInterval: 30_000,
    })
    const invitations = useQuery({
        queryKey: [...key, 'invitations'],
        queryFn: friendsEndpoints.listInvitations,
        networkMode: 'always',
        refetchInterval: 30_000,
    })
    const invalidate = () => queryClient.invalidateQueries({ queryKey: key })
    const send = useMutation({
        mutationFn: friendsEndpoints.sendInvitation,
        networkMode: 'always',
        onSuccess: invalidate,
    })
    const decide = useMutation({
        networkMode: 'always',
        mutationFn: ({
            id,
            decision,
        }: {
            id: string
            decision: 'accept' | 'reject'
        }) => friendsEndpoints.decideInvitation(id, decision),
        onSuccess: invalidate,
    })
    return { friends, invitations, send, decide }
}
