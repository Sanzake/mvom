import type { Review } from "./review.type";

export type GetReviewsByProductIdReqParams = {
	productId: string;
};

export type GetReviewsByProductIdResBody = {
	reviews: Review[];
};
