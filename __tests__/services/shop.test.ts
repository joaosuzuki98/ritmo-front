import { executeShopOperation } from '../../src/services/endpoints/shop'

const mockPost = jest.fn()
const mockGet = jest.fn()
const mockSet = jest.fn()
const mockReset = jest.fn()
const mockSync = jest.fn()

jest.mock('../../src/services/api', () => ({
    createApi: () => ({ post: (...args: unknown[]) => mockPost(...args) }),
}))
jest.mock('../../src/services/authSession', () => ({
    getValidAccessToken: () => Promise.resolve('token'),
}))
jest.mock('../../src/database/sync/synchronize', () => ({
    synchronizeDatabase: () => mockSync(),
}))
jest.mock('react-native-keychain', () => ({
    getGenericPassword: (...args: unknown[]) => mockGet(...args),
    setGenericPassword: (...args: unknown[]) => mockSet(...args),
    resetGenericPassword: (...args: unknown[]) => mockReset(...args),
    ACCESSIBLE: { WHEN_UNLOCKED_THIS_DEVICE_ONLY: 'device' },
}))

describe('shop operations', () => {
    const key = '8a12fa0c-3953-45a5-b475-54b739379d3f'
    beforeEach(() => {
        jest.clearAllMocks()
        mockGet.mockResolvedValue(false)
        mockSet.mockResolvedValue(true)
        mockReset.mockResolvedValue(true)
        mockSync.mockResolvedValue(undefined)
        mockPost
            .mockResolvedValueOnce({ data: { key } })
            .mockResolvedValueOnce({ data: {} })
    })
    it('saves a key before redeeming and synchronizes after success', async () => {
        await executeShopOperation('user', { type: 'redeem', value: 'CODE' })
        expect(mockSet).toHaveBeenCalledWith(
            'user',
            expect.stringContaining(key),
            expect.anything(),
        )
        expect(mockPost).toHaveBeenNthCalledWith(
            2,
            '/redeem-codes/redeem',
            { code: 'CODE' },
            expect.objectContaining({
                headers: expect.objectContaining({ 'Idempotency-Key': key }),
            }),
        )
        expect(mockSync).toHaveBeenCalledTimes(1)
        expect(mockReset).toHaveBeenCalledTimes(1)
    })
    it('keeps the operation when syncing fails and retries with the same key', async () => {
        mockSync.mockRejectedValueOnce(new Error('offline'))
        await expect(
            executeShopOperation('user', { type: 'redeem', value: 'CODE' }),
        ).rejects.toThrow('SHOP_SYNC_PENDING')
        expect(mockReset).not.toHaveBeenCalled()
        mockGet.mockResolvedValue({
            password: JSON.stringify({ type: 'redeem', value: 'CODE', key }),
        })
        mockPost.mockReset().mockResolvedValue({ data: {} })
        await executeShopOperation('user', { type: 'redeem', value: 'CODE' })
        expect(mockPost).toHaveBeenCalledTimes(1)
        expect(mockPost).toHaveBeenCalledWith(
            '/redeem-codes/redeem',
            { code: 'CODE' },
            expect.objectContaining({
                headers: expect.objectContaining({ 'Idempotency-Key': key }),
            }),
        )
    })
    it('does not overwrite a pending operation with another purchase', async () => {
        mockGet.mockResolvedValue({
            password: JSON.stringify({ type: 'redeem', value: 'CODE', key }),
        })
        await expect(
            executeShopOperation('user', { type: 'purchase', value: 'sun' }),
        ).rejects.toThrow('SHOP_PENDING_OTHER')
        expect(mockPost).not.toHaveBeenCalled()
    })
})
