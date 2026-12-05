import type { Request, Response } from 'express'
import { Router } from 'express'
import { AUTH_COOKIES } from '../../constants/cookies.js'
import { ROUTES } from '../../constants/routes.js'
import { clearAuthCookies, setAuthCookies } from '../../lib/auth-cookies.js'
import { validate } from '../midleware/validate.js'
import { loginBodyDTO, registerBodyDTO } from '../dto/index.js'
import { requireAuth } from '../midleware/midleware.js'

export function createAuthRouter(userService: any)
{
    const router = Router()

    router.post(
        ROUTES.auth.signUp,
        validate({ body: registerBodyDTO }),
        async (req: Request, res: Response) =>
        {
            try
            {
                const { email, password } = req.body as { email: string, password: string }
                const user = await userService.register(email, password)
                res.status(201).json(user)
            }
            catch (error)
            {
                console.log(error)
            }
        },
    )

    router.post(
        ROUTES.auth.signIn,
        validate({ body: loginBodyDTO }),
        async (req: Request, res: Response) =>
        {
            try
            {
                const { email, password } = req.body as { email: string, password: string }
                const result = await userService.login(email, password)
                setAuthCookies(res, result)
                res.json(result.user)
            }
            catch (error)
            {
                console.log(error)
            }
        },
    )

    router.post(ROUTES.auth.refresh, async (req: Request, res: Response) =>
    {
        try
        {
            const refreshToken = req.cookies?.[AUTH_COOKIES.refreshToken]
            const result = await userService.refresh(refreshToken)
            setAuthCookies(res, result)
            res.json({ success: true })
        }
        catch (error)
        {
            console.log(error)
        }
    })

    router.get(ROUTES.auth.me, requireAuth, async (req: Request, res: Response) =>
    {
        try
        {
            const userId = res.locals.userId
            const user = await userService.me(userId)
            res.json(user)
        }
        catch (error)
        {
            console.error(error)
        }
    })

    router.post(ROUTES.auth.logout, async (req: Request, res: Response) =>
    {
        try
        {
            const refreshToken = req.cookies?.[AUTH_COOKIES.refreshToken]
            if (refreshToken && typeof userService.logout === 'function')
            {
                await userService.logout(refreshToken)
            }
            clearAuthCookies(res)
            return res.status(200).json({ success: true })
        }
        catch (error)
        {
            console.error(error)
        }
    })

    return router
}