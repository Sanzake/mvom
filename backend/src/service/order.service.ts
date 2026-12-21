import { OrderStatus } from "../../../shared/enum/orderStatus.enum";
import type { Order } from "../../../shared/types/order/order.type";
import type { Customer } from "../entities/Customer.entity";
import type { Product } from "../entities/Product.entity";
import orderRepository from "../repository/order.repository";

const create = (customer: Customer, productsList: Product[]) => {
	const order = orderRepository.create({
		customer: customer,
		products: productsList,
	});
	orderRepository.save(order);
};

const getOrderById = (id: number): Promise<Order | null> =>
	orderRepository.findOne({
		where: { id },
		relations: { customer: true, products: true },
	});

const getOrdersByCustomer = (customer: Customer): Promise<Order[] | null> =>
	orderRepository.find({
		where: { customer: { id: customer.id } },
		relations: { products: true },
	});

const updateOrderStatus = (orderId: number) => {
	orderRepository.update(orderId, { status: OrderStatus.Delivered });
};

export default { create, getOrderById, getOrdersByCustomer, updateOrderStatus };
