import { AUTH_COOKIES } from './constants/cookies.js'
import { ROUTES } from './constants/routes.js'
import { createTokenHasher } from './lib/refresh-token.js'
import { createDb } from './prisma/db.js'
import { createPostRepository } from './repositories/post.js'
import { createRefreshSessionRepository } from './repositories/refresh_sesion.js'
import { createUserRepository } from './repositories/user.js'
import { createAuthRouter } from './transport/routers/auth.js'
import { createPostRouter } from './transport/routers/post.js'
import { createUserService } from './services/auth.js'
import { createPostService } from './services/post.js'
import { createPostHandler } from './transport/handlers/post.js'
import { requireAuth } from './transport/midleware/midleware.js'

export interface AppConfig {
    databaseUrl: string
    port: number
    corsOrigin: string
    accessTokenSecret: string
    refreshTokenSecret: string
}

export function createContainer(config: AppConfig) {
    const db = createDb(config.databaseUrl)

    const userRepository = createUserRepository(db)
    const refreshSessionRepository = createRefreshSessionRepository(db)
    const postRepository = createPostRepository(db)

    const tokenHasher = createTokenHasher(
        config.accessTokenSecret,
        config.refreshTokenSecret,
    )

    const passwordHasher = {
        async hashPassword(password: string) {
            return password
        },
        async verifyPassword(hash: string, password: string) {
            return hash === password
        },
    }

    const userService = createUserService({
        repository: userRepository,
        refreshSessionRepository,
        passwordHasher,
        tokenHasher,
    })

    const postService = createPostService(postRepository)
    const postHandler = createPostHandler(postService)

    const authRouter = createAuthRouter(userService)
    const postRouter = createPostRouter(postHandler, requireAuth)

    return {
        db,
        authRouter,
        postRouter,
        cookies: AUTH_COOKIES,
        routes: ROUTES,
    }
}

export type AppContainer = ReturnType<typeof createContainer>