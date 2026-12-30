import { type Request, type Response, Router } from "express";
import type { CreateProductReqBody } from "../../../shared/types/product/createProduct.type";
import type { DeleteProductReqBody } from "../../../shared/types/product/deleteProduct.type";
import type { GetProductByIdResBody } from "../../../shared/types/product/getProductById.type";
import type { GetProductsResBody } from "../../../shared/types/product/getProducts.type";
import type {
	GetProductsByFilterReqQuery,
	GetProductsByFilterResBody,
} from "../../../shared/types/product/getProductsByFilter.type";
import type { Product } from "../../../shared/types/product/product.type";
import type { ProductIdReqParams } from "../../../shared/types/product/productIdReqParams.type";
import type { UpdateProductReqBody } from "../../../shared/types/product/updateProduct.type";
import { AppError } from "../config/appError.config";
import { validate } from "../middlewares/validate.middleware";
import { validateVendor } from "../middlewares/validateVendor.middleware";
import { updateProductBodySchema } from "../schemas/product.validation";
import productService from "../service/product.service";
import userService from "../service/user.service";
import { verifyToken } from "../utils/token.util";
import reviewRouter from "./review.route";

const productRouter = Router();

productRouter.get(
	"/filter",
	async (
		req: Request<unknown, unknown, unknown, GetProductsByFilterReqQuery>,
		res: Response<GetProductsByFilterResBody>,
	) => {
		const filterParameter = req.query;

		if (filterParameter.category) {
			const data = await productService.getProductsByCategory(
				filterParameter.category,
			);

			res.json({ data });
		} else if (filterParameter.tag) {
			const tagList = filterParameter.tag.split(",");

			const data = await productService.getProductsByTagList(tagList);

			res.json({ data });
		}
	},
);

productRouter.get(
	"/",
	async (_req: Request, res: Response<GetProductsResBody>) => {
		const products = await productService.getAll();

		res.json({ products });
	},
);

productRouter.get(
	"/:productId",
	async (
		req: Request<ProductIdReqParams>,
		res: Response<GetProductByIdResBody>,
	) => {
		const productId: number = Number(req.params.productId);
		const product: Product | null = await productService.getById(productId);

		if (product === null) {
			throw new AppError("Product not found", 404);
		}

		res.json({ product });
	},
);

productRouter.post(
	"/",
	validateVendor(),
	async (
		req: Request<unknown, unknown, CreateProductReqBody>,
		res: Response,
	) => {
		const token = req.headers.authorization;
		if (!token) throw new AppError("Authorization header required", 401);

		const { userId } = verifyToken(token.slice(7));

		const user = await userService.getUserById(userId);
		const vendor = user?.vendor;

		const product = req.body.product;

		if (!vendor) {
			throw new AppError("Vendor not found!", 404);
		}

		await productService.create(product, vendor);

		res.sendStatus(201);
	},
);

productRouter.patch(
	"/:productId",
	validate(updateProductBodySchema),
	validateVendor(),
	async (
		req: Request<ProductIdReqParams, unknown, UpdateProductReqBody>,
		res: Response,
	) => {
		const productId = Number(req.params.productId);
		const data = req.body.data;

		await productService.update(productId, data);

		res.sendStatus(200);
	},
);

productRouter.delete(
	"/:productId",
	validateVendor(),
	async (
		req: Request<ProductIdReqParams, unknown, DeleteProductReqBody>,
		res: Response,
	) => {
		const productId = Number(req.params.productId);

		await productService.deleteProduct(productId);

		res.sendStatus(200);
	},
);

productRouter.use("/:productId/review", reviewRouter);

export default productRouter;
