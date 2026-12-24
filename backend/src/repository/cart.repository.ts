import { AppDataSource } from "../data-source";
import { Cart } from "../entities/Cart.entity";

const cartRepository = AppDataSource.getRepository(Cart);

export default cartRepository;
