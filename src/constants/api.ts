import { Platform } from 'react-native'
import Config from 'react-native-config'
import AsyncStorage from '@react-native-async-storage/async-storage'

const apiBaseUrl =
    Platform.OS === 'android'
        ? Config.API_BASE_URL_ANDROID
        : Config.API_BASE_URL_IOS

if (!apiBaseUrl) {
    throw new Error(
        `Missing API base URL for ${Platform.OS}. Check your .env file.`,
    )
}

const backendIpStorageKey = '@ritmo/temporary-backend-ip'

export const isValidBackendIp = (value: string) => {
    const parts = value.split('.')
    return (
        parts.length === 4 &&
        parts.every(
            part => /^(0|[1-9]\d{0,2})$/.test(part) && Number(part) <= 255,
        )
    )
}

export let API_BASE_URL = apiBaseUrl

export const getBackendIp = () => {
    const match = /^http:\/\/([^/:]+):3020\/api\/v1\/?$/.exec(API_BASE_URL)
    return match && isValidBackendIp(match[1]) ? match[1] : ''
}

export const saveBackendIp = async (value: string) => {
    const ip = value.trim()
    if (!isValidBackendIp(ip)) throw new Error('Invalid IPv4 address')
    await AsyncStorage.setItem(backendIpStorageKey, ip)
    API_BASE_URL = `http://${ip}:3020/api/v1`
}

export const hydrateBackendIp = async () => {
    const ip = await AsyncStorage.getItem(backendIpStorageKey)
    if (ip && isValidBackendIp(ip)) API_BASE_URL = `http://${ip}:3020/api/v1`
}
