import { type Request, type Response, Router } from "express";
import type { UpdateUserReqBody } from "../../../shared/types/user/UpdateUser";
import { AppError } from "../config/appError.config";
import customerService from "../service/customer.service";
import userService from "../service/user.service";
import vendorService from "../service/vendor.service";
import { verifyToken } from "../utils/token.util";

const userRouter = Router();

userRouter.get("/", async (req: Request, res: Response) => {
	const token = req.headers.authorization;
	if (!token) throw new AppError("Authorization header required", 401);

	const { userId } = verifyToken(token.slice(7));
	const user = await userService.getUserById(userId);

	res.json({ user });
});

userRouter.patch(
	"/",
	async (req: Request<unknown, unknown, UpdateUserReqBody>, res: Response) => {
		const token = req.headers.authorization;
		if (!token) throw new AppError("Authorization header required", 401);

		const { newName, newEmail } = req.body;

		const { userId, isVendor } = verifyToken(token.slice(7));

		const user = await userService.getUserById(userId);

		userService.updateUser(userId, newName, newEmail);

		if (isVendor && user?.vendor) {
			vendorService.updateVendor(user?.vendor?.id, newName, newEmail);
		} else if (user?.customer) {
			customerService.updateCustomer(user?.customer.id, newName, newEmail);
		}

		res.sendStatus(200);
	},
);

export default userRouter;
