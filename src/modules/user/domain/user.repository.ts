export type UserRole = "ADMIN" | "USER";

export interface UserEntity {
    id: number;
    name: string;
    email: string;
    password: string;
    role: UserRole;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateUserInput {
    name: string;
    email: string;
    password: string;
    role?: UserRole;
}

export interface UpdateUserInput {
    name?: string;
    email?: string;
    password?: string;
    role?: UserRole;
}

export interface UserRepository {
    create(data: CreateUserInput): Promise<UserEntity>;
    findByEmail(email: string): Promise<UserEntity | null>;
    findById(id: number): Promise<UserEntity | null>;
}
