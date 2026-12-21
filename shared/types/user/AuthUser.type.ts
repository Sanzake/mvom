import type { CreateUserData } from "./createUser.type";
import type { LoginUserData } from "./loginUser.type";

export type AuthUserResBody = {
	token: string;
};

export type AuthUserReqBody = {
	user: CreateUserData | LoginUserData;
};
