import type { User } from "./user.type";

export type LoginUserData = Pick<User, "email"> & { password: string };
