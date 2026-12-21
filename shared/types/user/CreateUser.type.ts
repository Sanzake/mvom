import type { User } from "./user.type";

export type CreateUserData = Pick<
	User,
	"name" | "email" | "passwordHash" | "role"
>;
