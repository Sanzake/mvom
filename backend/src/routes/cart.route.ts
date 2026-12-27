import { type Request, type Response, Router } from "express";
import type {
	AddItemToCartReqBody,
	AddItemToCartResBody,
} from "../../../shared/types/cart/addItemToCart.type";
import type {
	ChangeQuantityReqBody,
	ChangeQuantityReqParams,
} from "../../../shared/types/cart/changeQuantity.type";
import type { GetCartResBody } from "../../../shared/types/cart/getCart.type";
import { AppError } from "../config/appError.config";
import cartService from "../service/cart.service";
import { verifyToken } from "../utils/token.util";

const cartRouter = Router();

cartRouter.get("/", async (req: Request, res: Response<GetCartResBody>) => {
	const token = req.headers.authorization;

	if (!token) {
		throw new AppError("Error! Authorization header required!", 401);
	}

	const { userId } = verifyToken(token.slice(7));
	const cart = await cartService.getCart(String(userId));

	res.json({ cart });
});

cartRouter.post(
	"/",
	async (
		req: Request<unknown, unknown, AddItemToCartReqBody>,
		res: Response<AddItemToCartResBody>,
	) => {
		const token = req.headers.authorization;
		if (!token) throw new AppError("Authorization header required", 401);

		const { userId } = verifyToken(token.slice(7));
		const { productId, quantity } = req.body;

		const cart = await cartService.addItem(
			String(userId),
			String(productId),
			quantity ? Number(quantity) : 1,
		);

		res.json({ cart });
	},
);

cartRouter.patch(
	"/:cartItemId",
	async (
		req: Request<ChangeQuantityReqParams, unknown, ChangeQuantityReqBody>,
		res: Response,
	) => {
		const token = req.headers.authorization;
		if (!token) throw new AppError("Authorization header required", 401);

		const { userId } = verifyToken(token.slice(7));
		const cartItemId = req.params.cartItemId;

		const { newQuantity } = req.body;

		cartService.changeQuantity(userId, Number(cartItemId), newQuantity);

		res.sendStatus(200);
	},
);

export default cartRouter;
