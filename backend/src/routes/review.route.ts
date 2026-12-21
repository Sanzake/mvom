import { type Request, type Response, Router } from "express";
import type {
	CreateReviewReqBody,
	CreateReviewReqParams,
} from "../../../shared/types/review/createReview.type";
import type { DeleteReviewReqParams } from "../../../shared/types/review/deleteReview.type";
import type {
	GetReviewsByProductIdReqParams,
	GetReviewsByProductIdResBody,
} from "../../../shared/types/review/getReviewsByProductId.type";
import type {
	UpdateReviewReqBody,
	UpdateReviewReqParams,
} from "../../../shared/types/review/updateReview.type";
import reviewService from "../service/review.service";

const reviewRouter = Router({ mergeParams: true });

reviewRouter.post(
	"/",
	async (
		req: Request<CreateReviewReqParams, unknown, CreateReviewReqBody>,
		res: Response,
	) => {
		const { productId } = req.params;
		const { content, customerId } = req.body;
		await reviewService.create(content, Number(customerId), Number(productId));
		res.sendStatus(201);
	},
);

reviewRouter.get(
	"/",
	async (
		req: Request<GetReviewsByProductIdReqParams>,
		res: Response<GetReviewsByProductIdResBody>,
	) => {
		const { productId } = req.params;

		const reviews = await reviewService.getReviewsByProductId(
			Number(productId),
		);

		res.json({ reviews });
	},
);

reviewRouter.patch(
	"/:reviewId",
	async (
		req: Request<UpdateReviewReqParams, unknown, UpdateReviewReqBody>,
		res: Response,
	) => {
		const { reviewId } = req.params;
		const { data } = req.body;

		await reviewService.update(Number(reviewId), data);

		res.sendStatus(200);
	},
);

reviewRouter.delete(
	"/:reviewId",
	async (req: Request<DeleteReviewReqParams>, res: Response) => {
		const { reviewId } = req.params;

		reviewService.deleteReview(Number(reviewId));

		res.sendStatus(200);
	},
);

export default reviewRouter;
