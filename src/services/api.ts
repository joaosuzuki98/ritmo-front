import axios from 'axios'

export type ApiOptions = {
    baseUrl: string | (() => string)
}

export const createApi = ({ baseUrl }: ApiOptions) => {
    const api = axios.create({
        baseURL: typeof baseUrl === 'string' ? baseUrl : undefined,
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
        },
    })
    if (typeof baseUrl === 'function') {
        api.interceptors.request.use(config => {
            config.baseURL = baseUrl()
            return config
        })
    }
    return api
}
