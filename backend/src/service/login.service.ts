import type { AuthUserResBody } from "@shared/types/user/AuthUser.type";
import type { LoginUserData } from "../../../shared/types/user/LoginUser.type";
import { AppError } from "../config/appError.config";
import { comparePassword } from "../utils/passwordHash.util";
import { generateToken } from "../utils/token.util";
import userService from "./user.service";

const login = async (user: LoginUserData): Promise<AuthUserResBody> => {
	const currentUser = await userService.getUserByEmail(user.email);

	if (!currentUser)
		throw new AppError("ERROR! Invalid email or password!", 401);

	const isAuthenticated = await comparePassword(
		user.password,
		currentUser.passwordHash,
	);

	if (!isAuthenticated)
		throw new AppError("ERROR! Invalid email or password!", 401);

	return {
		token: generateToken({isVendor: currentUser.role === "vendor", userId: currentUser.id})
	};
};

export default { login };
