import { useEffect, useState } from 'react'
import { BackHandler } from 'react-native'

import type { User } from '../database'
import { UserProfileScreen } from '../screens/UserProfile/UserProfileScreen'
import type { Friend } from '../services/endpoints/friends'

type UserProfileFlowProps = {
    currentUser: User
    initialUser: Friend
    totalAccessDays: number
    onMenuPress: () => void
    onClose: () => void
    onOpenOwnProfile: () => void
}

export const UserProfileFlow = ({
    currentUser,
    initialUser,
    totalAccessDays,
    onMenuPress,
    onClose,
    onOpenOwnProfile,
}: UserProfileFlowProps) => {
    const [history, setHistory] = useState([initialUser])
    const user = history[history.length - 1]
    const handleBack = () => {
        if (history.length > 1) setHistory(current => current.slice(0, -1))
        else onClose()
    }
    useEffect(() => {
        if (history.length <= 1) return
        const subscription = BackHandler.addEventListener(
            'hardwareBackPress',
            () => {
                setHistory(current => current.slice(0, -1))
                return true
            },
        )
        return () => subscription.remove()
    }, [history.length])

    return (
        <UserProfileScreen
            key={user.id}
            currentUser={currentUser}
            user={user}
            totalAccessDays={totalAccessDays}
            onMenuPress={onMenuPress}
            onBack={handleBack}
            onOpenUserProfile={next => {
                if (next.id === currentUser.id) onOpenOwnProfile()
                else setHistory(current => [...current, next])
            }}
        />
    )
}
