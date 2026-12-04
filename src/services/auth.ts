import type { UserServiceDependencies } from './token.types.js';

export function createUserService(deps: UserServiceDependencies) {
    const { repository, refreshSessionRepository, passwordHasher, tokenHasher } = deps;

    return {
        async register(email: string, password: string) {
            const passwordHash = await passwordHasher.hashPassword(password);
            const user = await repository.createUser(email.trim(), passwordHash);
            return { id: user.id, email: user.email };
        },

        async login(email: string, password: string) {
            const user = await repository.getUserByEmail(email.trim());

            if (!user) {
                throw new Error('INVALID CREDENTIALS');
            }

            const isValid = await passwordHasher.verifyPassword(user.password, password);
            if (!isValid) {
                throw new Error('INVALID CREDENTIALS');
            }

            const accessToken = tokenHasher.signAccessToken(user.id);
            const refreshToken = tokenHasher.signRefreshToken(user.id);

            return {
                user: { id: user.id, email: user.email },
                accessToken,
                refreshToken,
            };
        },

        async refresh(refreshToken: string) {
            try {
                const userId = tokenHasher.verifyRefreshToken(refreshToken);
                const user = await repository.getById(userId);

                if (!user) {
                    throw new Error('INVALID_REFRESH_TOKEN');
                }

                const accessToken = tokenHasher.signAccessToken(user.id);
                const nextRefreshToken = tokenHasher.signRefreshToken(user.id);

                return {
                    accessToken,
                    refreshToken: nextRefreshToken,
                };
            } catch (error) {
                console.log(error)
            }
        },

        async me(userId: string) {
            const user = await repository.getById(userId);
            if (!user) {
                throw new Error('USER_NOT_FOUND');
            }
            return { id: user.id, email: user.email };
        },

        async logout(refreshToken: string) {
            if (!refreshToken) return;
            await refreshSessionRepository.delete(
                tokenHasher.hashRefreshToken(refreshToken),
            );
        },
    };
}