import { type Request, type Response, Router } from "express";
import { AppError } from "../config/appError.config";
import { validateVendor } from "../middlewares/validateVendor.middleware";
import userService from "../service/user.service";
import vendorService from "../service/vendor.service";
import { verifyToken } from "../utils/token.util";

const vendorRouter = Router();

vendorRouter.get("/", validateVendor(), async (req: Request, res: Response) => {
	const token = req.headers.authorization;
	if (!token) throw new AppError("Authorization header required", 401);

	const { userId } = verifyToken(token.slice(7));

	const user = await userService.getUserById(userId);
	if (!user?.vendor) throw new AppError("Vendor not found!", 404);

	const vendor = await vendorService.getById(user.vendor?.id);
	if (!vendor) throw new AppError("Vendor not found!", 404);

	res.json({ vendor });
});

export default vendorRouter;
