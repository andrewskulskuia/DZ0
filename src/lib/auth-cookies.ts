import type { Response } from 'express'
import { AUTH_COOKIES } from '../constants/cookies.js'

const BASE_COOKIE_OPTIONS = {
    httpOnly: true,
    sameSite: 'lax' as const,
    path: '/',
}

export function setAuthCookies(
    res: Response,
    tokens: { accessToken: string; refreshToken: string },
) {
    res.cookie(AUTH_COOKIES.accessToken, tokens.accessToken, BASE_COOKIE_OPTIONS)
    res.cookie(AUTH_COOKIES.refreshToken, tokens.refreshToken, BASE_COOKIE_OPTIONS)
}

export function clearAuthCookies(res: Response) {
    res.clearCookie(AUTH_COOKIES.accessToken, BASE_COOKIE_OPTIONS)
    res.clearCookie(AUTH_COOKIES.refreshToken, BASE_COOKIE_OPTIONS)
}