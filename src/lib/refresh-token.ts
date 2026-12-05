import { createHash, randomUUID } from 'node:crypto';
import jwt from 'jsonwebtoken';
import type { TokenServiceContract } from '../services/token.types.js';

export function createTokenHasher(
    accessTokenSecret: string,
    refreshTokenSecret: string,
): TokenServiceContract {
    return {
        signAccessToken(userId: string) {
            return jwt.sign({}, accessTokenSecret, {
                algorithm: 'HS256',
                subject: userId,
                expiresIn: '15m',
            });
        },

        signRefreshToken(userId: string) {
            return jwt.sign({ type: 'refresh' }, refreshTokenSecret, {
                algorithm: 'HS256',
                subject: userId,
                expiresIn: '7d',
                jwtid: randomUUID(),
            });
        },

        verifyAccessToken(token: string) {
            try {
                const payload = jwt.verify(token, accessTokenSecret, {
                    algorithms: ['HS256'],
                });
                if (typeof payload === 'string' || typeof payload.sub !== 'string') {
                    throw new Error();
                }
                return payload.sub;
            } catch {
                throw new Error('INVALID_ACCESS_TOKEN');
            }
        },

        verifyRefreshToken(token: string) {
            try {
                const payload = jwt.verify(token, refreshTokenSecret, {
                    algorithms: ['HS256'],
                });
                if (
                    typeof payload === 'string' ||
                    typeof payload.sub !== 'string' ||
                    payload.type !== 'refresh'
                ) {
                    throw new Error();
                }
                return payload.sub;
            } catch {
                throw new Error('INVALID_REFRESH_TOKEN');
            }
        },

        hashRefreshToken(token: string): string {
            return createHash('sha256').update(token).digest('hex');
        },
    };
}