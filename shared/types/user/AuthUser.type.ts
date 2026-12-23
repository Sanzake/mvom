import type { CreateUserData } from "./CreateUser.type";
import type { LoginUserData } from "./LoginUser.type";

export type AuthUserResBody = {
	token: string,
	isVendor: boolean
};

export type CreateUserReqBody = Pick<CreateUserData, "name" | "email" | "role"> & {
	password: string;
};

export type AuthUserReqBody = {
	user: CreateUserReqBody | LoginUserData;
};
