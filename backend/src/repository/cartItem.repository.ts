import { AppDataSource } from "../data-source";
import { CartItem } from "../entities/CartItem.entity";

const cartItemRepository = AppDataSource.getRepository(CartItem);

export default cartItemRepository;
