import { prisma } from "../../../config/prisma.js";
import {
    UserRepository,
    UserEntity,
    CreateUserInput
} from "../domain/user.repository.js";

export class PrismaUserRepository implements UserRepository {

    async create(data: CreateUserInput): Promise<UserEntity> {
        return prisma.user.create({
            data
        });
    }

    async findByEmail(email: string): Promise<UserEntity | null> {
        return prisma.user.findUnique({
            where: { email }
        });
    }

    async findById(id: number): Promise<UserEntity | null> {
        return prisma.user.findUnique({
            where: { id }
        });
    }
}