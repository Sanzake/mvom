import { AppDataSource } from "../data-source";
import { OrderItem } from "../entities/OrderItem.entity";

const orderItemRepository = AppDataSource.getRepository(OrderItem);

export default orderItemRepository;
