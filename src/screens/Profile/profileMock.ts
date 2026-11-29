export const profileFriends = [
    { id: '1', handle: '@abc123', habits: 24, mascot: 'moon' },
    { id: '2', handle: '@stella', habits: 18, mascot: 'mars' },
    { id: '3', handle: '@luna', habits: 12, mascot: 'moon' },
    { id: '4', handle: '@orbit', habits: 20, mascot: 'moon' },
    { id: '5', handle: '@sunny', habits: 24, mascot: 'sun' },
    { id: '6', handle: '@cosmos', habits: 16, mascot: 'mars' },
    { id: '7', handle: '@nova', habits: 9, mascot: 'moon' },
    { id: '8', handle: '@sol', habits: 15, mascot: 'sun' },
    { id: '9', handle: '@sky', habits: 11, mascot: 'moon' },
    { id: '10', handle: '@astro', habits: 21, mascot: 'mars' },
] as const

export type ProfileFriend = (typeof profileFriends)[number]
