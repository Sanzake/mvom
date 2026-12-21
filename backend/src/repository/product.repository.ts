import { AppDataSource } from "../data-source";
import { Product } from "../entities/Product.entity";

const productRepository = AppDataSource.getRepository(Product);

export default productRepository;
