import { type Request, type Response, Router } from "express";
import { ProductCategory } from "../../../shared/enum/productCategory.enum";
import type { GetCategoriesResBody } from "../../../shared/types/category/getCategories.type";

const categoryRouter = Router();

categoryRouter.get(
	"/",
	(_req: Request, res: Response<GetCategoriesResBody>) => {
		const categories = Object.values(ProductCategory);
		res.json({ categories });
	},
);

export default categoryRouter;
