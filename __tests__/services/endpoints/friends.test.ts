const mockGet = jest.fn()
const mockPost = jest.fn()
const mockPatch = jest.fn()
jest.mock('../../../src/services/api', () => ({
    createApi: () => ({ get: mockGet, post: mockPost, patch: mockPatch }),
}))
jest.mock('../../../src/services/authSession', () => ({
    getValidAccessToken: jest.fn(),
}))
import { getValidAccessToken } from '../../../src/services/authSession'
const { friendsEndpoints } =
    require('../../../src/services/endpoints/friends') as typeof import('../../../src/services/endpoints/friends')

describe('friend endpoints', () => {
    beforeEach(() => {
        jest.resetAllMocks()
        jest.mocked(getValidAccessToken).mockResolvedValue('token')
    })
    it('loads all pages using the authenticated session', async () => {
        mockGet.mockResolvedValueOnce({
            data: {
                data: [
                    { id: '1', name: 'Ana', handle: 'ana', mascotType: null },
                ],
                page: 1,
                totalPages: 2,
            },
        })
        mockGet.mockResolvedValueOnce({
            data: {
                data: [
                    {
                        id: '2',
                        name: 'Luna',
                        handle: 'luna',
                        mascotType: 'moon',
                    },
                ],
                page: 2,
                totalPages: 2,
            },
        })
        expect(await friendsEndpoints.listFriends()).toHaveLength(2)
        expect(mockGet).toHaveBeenNthCalledWith(2, '/friends', {
            headers: { Authorization: 'Bearer token' },
            params: { page: 2, pageSize: 100 },
        })
    })
    it('sends and answers invitations with authorization', async () => {
        await friendsEndpoints.sendInvitation('ana')
        await friendsEndpoints.decideInvitation('invite', 'reject')
        expect(mockPost).toHaveBeenCalledWith(
            '/friend-invitations',
            { handle: 'ana' },
            { headers: { Authorization: 'Bearer token' } },
        )
        expect(mockPatch).toHaveBeenCalledWith(
            '/friend-invitations/invite',
            { decision: 'reject' },
            { headers: { Authorization: 'Bearer token' } },
        )
    })
    it('does not send a request without an authenticated session', async () => {
        jest.mocked(getValidAccessToken).mockResolvedValue(null)
        await expect(friendsEndpoints.sendInvitation('ana')).rejects.toThrow(
            'AUTH_REQUIRED',
        )
        expect(mockPost).not.toHaveBeenCalled()
    })
})
