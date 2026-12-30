import type { CreateUserData } from "../../../shared/types/user/CreateUser.type";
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
	return userRepository.findOne({
		where: { email },
		relations: { customer: true },
	});
};

const getUserById = (id: number): Promise<User | null> =>
	userRepository.findOne({
		where: { id },
		relations: {
			customer: {
				cart: { cartItems: { product: { vendor: true } } },
				addresses: true,
				orders: { orderItems: { product: true } },
			},
			vendor: true,
		},
		order: { customer: { cart: { cartItems: { createdAt: "ASC" } } } },
	});

const updateUser = (userId: number, newName: string, newEmail: string) => {
	userRepository.update({ id: userId }, { name: newName, email: newEmail });
};

export default { create, getUserByEmail, getUserById, updateUser };
