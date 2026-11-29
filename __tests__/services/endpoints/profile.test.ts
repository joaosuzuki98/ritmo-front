const mockGet = jest.fn()
const mockPatch = jest.fn()
jest.mock('../../../src/services/api', () => ({
    createApi: () => ({ get: mockGet, patch: mockPatch }),
}))
jest.mock('../../../src/services/authSession', () => ({
    getValidAccessToken: jest.fn(),
}))

import { getValidAccessToken } from '../../../src/services/authSession'
const { profileEndpoints } =
    require('../../../src/services/endpoints/profile') as typeof import('../../../src/services/endpoints/profile')

describe('profile handle endpoints', () => {
    beforeEach(() => jest.resetAllMocks())

    it('authenticates availability and update requests', async () => {
        jest.mocked(getValidAccessToken).mockResolvedValue('token')
        mockGet.mockResolvedValue({ data: { handle: 'ana', available: true } })
        mockPatch.mockResolvedValue({ data: { handle: 'ana' } })
        await expect(profileEndpoints.checkHandle('ana')).resolves.toEqual({
            handle: 'ana',
            available: true,
        })
        await expect(profileEndpoints.updateHandle('ana')).resolves.toEqual({
            handle: 'ana',
        })
        expect(mockGet).toHaveBeenCalledWith('/profile/handle/availability', {
            params: { handle: 'ana' },
            headers: { Authorization: 'Bearer token' },
        })
        expect(mockPatch).toHaveBeenCalledWith(
            '/profile/handle',
            { handle: 'ana' },
            {
                headers: { Authorization: 'Bearer token' },
            },
        )
    })

    it('does not send an unauthenticated update', async () => {
        jest.mocked(getValidAccessToken).mockResolvedValue(null)
        await expect(profileEndpoints.updateHandle('ana')).rejects.toThrow(
            'AUTH_REQUIRED',
        )
        expect(mockPatch).not.toHaveBeenCalled()
    })
})
