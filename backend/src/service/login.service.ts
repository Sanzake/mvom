import type { LoginUserData } from "../../../shared/types/user/loginUser.type";
import { AppError } from "../config/appError.config";
import { comparePassword } from "../utils/passwordHash.util";
import { generateToken } from "../utils/token.util";
import userService from "./user.service";

const login = async (user: LoginUserData): Promise<string> => {
	const currentUser = await userService.getUserByEmail(user.email);
	
	if (!currentUser)
		throw new AppError("ERROR! Invalid email or password!", 401);
	
	const isAuthenticated = await comparePassword(
		user.passwordHash,
		currentUser.passwordHash,
	);
	
	if (!isAuthenticated)
		throw new AppError("ERROR! Invalid email or password!", 401);

	return generateToken(currentUser.role);
};

export default { login };
