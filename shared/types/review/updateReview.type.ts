import type { Review } from "./review.type";

export type UpdateReviewReqParams = {
	reviewId: string;
};

export type UpdateReviewReqBody = {
	data: Review;
};
