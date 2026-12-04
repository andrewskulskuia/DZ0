import type { RefreshSessionRepositoryContract } from "../domein/token/repository";
import type { UserRepositoryContract } from "../domein/User/repository";

export interface UserInput {
	email: string;
	password: string;
}

export interface PasswordHasherContract {
	hashPassword: (password: string) => Promise<string>;
	verifyPassword: (hash: string, password: string) => Promise<boolean>;
}

export interface TokenServiceContract
{
	signAccessToken: (userId: string) => string
	signRefreshToken: (userId: string) => string

	verifyAccessToken: (token: string) => string
	verifyRefreshToken: (token: string) => string

	hashRefreshToken: (hash: string) => string
}

export interface UserServiceDependencies {
	repository: UserRepositoryContract,
	refreshSessionRepository: RefreshSessionRepositoryContract,
	passwordHasher: PasswordHasherContract,
	tokenHasher: TokenServiceContract
}

export interface UserTokens {
	accessToken: string;
	refreshToken: string;
}