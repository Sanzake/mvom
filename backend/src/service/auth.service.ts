import type { CreateUserData } from "../../../shared/types/user/createUser.type";
import customerService from "./customer.service";
import userService from "./user.service";
import vendorService from "./vendor.service";

const register = async (user: CreateUserData): Promise<void> => {
	const newUser = await userService.create({
		name: user.name,
		email: user.email,
		passwordHash: user.passwordHash,
		role: user.role,
	});

	if (user.role === "vendor") {
		await vendorService.create(newUser);
	} else if (user.role === "customer") {
		await customerService.create(newUser);
	}
};

export default { register };
