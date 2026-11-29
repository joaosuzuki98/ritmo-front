import { createContext } from 'react'

export const ProfileNavigationContext = createContext<(() => void) | null>(null)
