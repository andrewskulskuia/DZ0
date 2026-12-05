import type { User } from "../domein/User/entity";
import type { UserRepositoryContract } from "../domein/User/repository";
import type { DbClient } from "../prisma/db.js";

export function createUserRepository(db: DbClient): UserRepositoryContract {
    const userModel = db.orm.public.User;

    return {
        async createUser(email, password): Promise<User> {
            try {
                return await userModel.create({
                    email,
                    password,
                });
            } catch (error: unknown) {
                const err = error as { sqlState?: string };
                if (err?.sqlState === "23505") {
                    throw new Error(`Email ${email} is already used!`);
                }
                throw error;
            }
        },

        async getUserByEmail(email): Promise<User | null> {
            const result = await userModel.where({ email }).first();
            return result || null;
        },

        async getById(id: string): Promise<User | null> {
            const result = await userModel.where({ id }).first();
            return result || null;
        },
    };
}