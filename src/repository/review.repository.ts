import { AppDataSource } from "../data-source";
import { Review } from "../entities/Review.entity";

const reviewRepository = AppDataSource.getRepository(Review);

export default reviewRepository;
