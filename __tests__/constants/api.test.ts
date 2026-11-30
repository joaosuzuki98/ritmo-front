import AsyncStorage from '@react-native-async-storage/async-storage'

import {
    API_BASE_URL,
    getBackendIp,
    hydrateBackendIp,
    isValidBackendIp,
    saveBackendIp,
} from '../../src/constants/api'
import { createApi } from '../../src/services/api'

describe('temporary backend IP', () => {
    it('accepts only valid IPv4 addresses', () => {
        expect(isValidBackendIp('10.208.82.161')).toBe(true)
        for (const value of [
            '10.1.1',
            '10.1.1.256',
            '10.01.1.1',
            'http://10.1.1.1',
            '10.1.1.1:3020',
        ]) {
            expect(isValidBackendIp(value)).toBe(false)
        }
    })

    it('persists the address, restores it and updates existing API clients', async () => {
        const api = createApi({ baseUrl: () => API_BASE_URL })
        await saveBackendIp('10.208.82.161')
        expect(getBackendIp()).toBe('10.208.82.161')
        expect(API_BASE_URL).toBe('http://10.208.82.161:3020/api/v1')

        await AsyncStorage.setItem('@ritmo/temporary-backend-ip', '10.1.2.3')
        await hydrateBackendIp()
        expect(API_BASE_URL).toBe('http://10.1.2.3:3020/api/v1')

        const adapter = jest.fn().mockImplementation(async config => ({
            data: null,
            status: 200,
            statusText: 'OK',
            headers: {},
            config,
        }))
        await api.get('/test', { adapter })
        expect(adapter.mock.calls[0][0].baseURL).toBe(
            'http://10.1.2.3:3020/api/v1',
        )
    })
})
