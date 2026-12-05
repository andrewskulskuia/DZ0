import jwt from 'jsonwebtoken'
import { AUTH_COOKIES } from '../../constants/cookies.js'

export function requireAuth(req: any, res: any, next: any) {
    try {
        const token = req.cookies?.[AUTH_COOKIES.accessToken]

        const secret = process.env.ACCESS_TOKEN
        if (!secret) {
            return res.status(401).json({ error: 'UNAUTHORIZED' })
        }

        const payload: any = jwt.verify(token, secret)
        const userId = payload.userId ?? payload.sub

        res.locals.userId = userId
        return next()
    } catch(error) {
        return res.status(401).json({ error: error })
    }
}