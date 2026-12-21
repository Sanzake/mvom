import { AppDataSource } from "../data-source";
import { Order } from "../entities/Order.entity";

const orderRepository = AppDataSource.getRepository(Order);

export default orderRepository;
