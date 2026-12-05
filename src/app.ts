import cookieParser from 'cookie-parser'
import cors from 'cors'
import express from 'express'
import { ROUTES } from './constants/routes.js'
import type { AppContainer } from './container.js'

export interface CreateAppOptions {
    corsOrigin: string
}

export function createApp(container: AppContainer, options: CreateAppOptions) {
    const app = express()

    app.use(
        cors({
            origin: options.corsOrigin,
            credentials: true,
        }),
    )
    app.use(express.json())
    app.use(cookieParser())

    app.use(ROUTES.auth.base, container.authRouter)
    app.use(ROUTES.posts.base, container.postRouter)

    return app
}