import { OrderStatus } from "../../../shared/enum/orderStatus.enum";
import type { Order } from "../../../shared/types/order/order.type";
import { AppError } from "../config/appError.config";
import type { Customer } from "../entities/Customer.entity";
import cartItemRepository from "../repository/cartItem.repository";
import orderRepository from "../repository/order.repository";
import orderItemRepository from "../repository/orderItem.repository";
import userService from "./user.service";

const create = async (userId: number) => {
	const user = await userService.getUserById(userId);
	if (!user) throw new AppError("ERROR! User not found!", 404);

	const customer = user.customer;
	if (!customer) throw new AppError("ERROR! Customer not found!", 404);

	const cart = customer?.cart;
	if (!cart) throw new AppError("ERROR! Cart not found!", 404);

	const cartItems = cart.cartItems;
	if (cartItems.length === 0) throw new AppError("ERROR! Cart is empty!", 400);

	const orderItems = cartItems.map((cartItem) =>
		orderItemRepository.create({
			product: cartItem.product,
			quantity: cartItem.quantity,
		}),
	);

	const order = orderRepository.create({
		customer: customer,
		orderItems: orderItems,
	});
	const savedOrder = await orderRepository.save(order);

	await cartItemRepository.softRemove(cartItems);

	return savedOrder;
};

const getOrderById = (id: number): Promise<Order | null> =>
	orderRepository.findOne({
		where: { id },
		relations: { customer: true, orderItems: true },
	});

const getOrdersByCustomer = (customer: Customer): Promise<Order[] | null> =>
	orderRepository.find({
		where: { customer: { id: customer.id } },
		relations: { orderItems: true },
	});

const updateOrderStatus = (orderId: number) => {
	orderRepository.update(orderId, { status: OrderStatus.Delivered });
};

export default { create, getOrderById, getOrdersByCustomer, updateOrderStatus };
