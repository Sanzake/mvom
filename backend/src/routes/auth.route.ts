import { type Request, type Response, Router } from "express";
import type {
	AuthUserReqBody,
	AuthUserResBody,
} from "../../../shared/types/user/AuthUser.type";
import authService from "../service/auth.service";
import loginService from "../service/login.service";
import { hashPassword } from "../utils/passwordHash.util";

const authRouter = Router();

authRouter.post(
	"/",
	async (
		req: Request<unknown, unknown, AuthUserReqBody>,
		res: Response<AuthUserResBody>,
	) => {
		const modeParameter = req.query.mode;
		const user = req.body.user;

		if (modeParameter === "signup") {
			if ("name" in user) {
				user.passwordHash = await hashPassword(user.passwordHash);
				await authService.register(user);
				res.sendStatus(201);
			}
		} else if (modeParameter === "login") {
			const token = await loginService.login(user);
			res.json({ token });
		}
	},
);

export default authRouter;
