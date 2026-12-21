import type { InsertResult } from "typeorm";
import type { UpdateResult } from "typeorm/browser";
import type { Review } from "../../../shared/types/review/review.type";
import reviewRepository from "../repository/review.repository";

const create = (
	content: string,
	customerId: number,
	productId: number,
): Promise<InsertResult> =>
	reviewRepository.insert({
		content: content,
		author: { id: customerId },
		product: { id: productId },
	});

const getReviewsByProductId = (productId: number): Promise<Review[]> =>
	reviewRepository.find({ where: { product: { id: productId } } });

const update = (reviewId: number, data: Review): Promise<UpdateResult> =>
	reviewRepository.update(reviewId, data);

const deleteReview = (reviewId: number) =>
	reviewRepository.softDelete(reviewId);

export default { create, getReviewsByProductId, update, deleteReview };
