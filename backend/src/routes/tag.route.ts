import { type Request, type Response, Router } from "express";
import type { CreateTagReqBody } from "../../../shared/types/tag/createTag.type";
import type { GetTagsResBody } from "../../../shared/types/tag/getTags.type";
import { AppError } from "../config/appError.config";
import tagService from "../service/tag.service";

const logRouter = Router();

logRouter.get("/", async (_req: Request, res: Response<GetTagsResBody>) => {
	const tags = await tagService.getAll();

	res.json({ tags });
});

logRouter.post("/", async (req: Request<CreateTagReqBody>, res: Response) => {
	if (!req.body.tagName) {
		throw new AppError("Error! There is no tag name requested!", 404);
	}

	await tagService.create(req.body.tagName);

	res.sendStatus(201);
});

export default logRouter;
