import type { User } from "./entity";
import type { Contract } from "../../prisma/contract.d"; // Шлях до твого контракту

export interface UserRepositoryContract {
    createUser: (email: string, password: string) => Promise<User>;
    getUserByEmail: (email: string) => Promise<User | null>;
    getById: (id: string) => Promise<User | null>;
}

export function createUserRepository(db: any): UserRepositoryContract {
    const model = db.models?.User || db.User || db.user || db.contract?.User;

    return {
        async createUser(email, password) {
            return model.create({ data: { email, password } });
        },

        async getUserByEmail(email) {
            return model.findUnique({ where: { email } });
        },

        async getById(id) {
            return model.findUnique({ where: { id } });
        },
    };
}