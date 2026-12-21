import type { CreateUserData } from "../../../shared/types/user/createUser.type";
import type { User } from "../../../shared/types/user/user.type";
import { AppError } from "../config/appError.config";
import userRepository from "../repository/user.repository";

const create = async (user: CreateUserData): Promise<User> => {
	const isExist = await getUserByEmail(user.email);
	if (isExist) throw new AppError("ERROR! This email already taken!", 409);

	const newUser = userRepository.create({
		name: user.name,
		email: user.email,
		passwordHash: user.passwordHash,
		role: user.role,
	});
	return userRepository.save(newUser);
};

const getUserByEmail = (email: string): Promise<User | null> => {
	return userRepository.findOne({ where: { email } });
};

export default { create, getUserByEmail };
