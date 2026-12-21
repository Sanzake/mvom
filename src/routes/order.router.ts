import { type Request, type Response, Router } from "express";
import type { CustomerIdReqParams } from "../../shared/types/customer/CustomerIdReqParams.type";
import type { CreateOrderReqBody } from "../../shared/types/order/createOrder.type";
import type { GetOrderResBody } from "../../shared/types/order/getOrder.type";
import type { GetOrdersByCustomerResBody } from "../../shared/types/order/getOrdersByCustomer.type";
import type { OrderIdReqParams } from "../../shared/types/order/OrderIdReqParams.type";
import { AppError } from "../config/appError.config";
import customerService from "../service/customer.service";
import orderService from "../service/order.service";

const orderRouter = Router({ mergeParams: true });

orderRouter.post(
	"/",
	async (
		req: Request<CustomerIdReqParams, unknown, CreateOrderReqBody>,
		res: Response,
	) => {
		const { customerId } = req.params;

		const customer = await customerService.getCustomerById(Number(customerId));
		if (customer === null) {
			throw new AppError("Error! Customer not found!", 404);
		}

		const productsList = req.body.productsList;

		orderService.create(customer, productsList);

		res.sendStatus(201);
	},
);

orderRouter.get(
	"/:orderId",
	async (
		req: Request<OrderIdReqParams>,
		res: Response<GetOrderResBody>,
	) => {
		const { customerId, orderId } = req.params;

		const customer = await customerService.getCustomerById(Number(customerId));
		if (customer === null) {
			throw new AppError("Error! Customer not found!", 404);
		}

		const order = await orderService.getOrderById(Number(orderId));
		if (order === null) {
			throw new AppError("Order not found!", 404);
		}

		if (order.customer.id !== customer.id) {
			throw new AppError(
				`Not found order #${orderId} for customer #${customer.name}`,
				404,
			);
		}

		res.json({ data: order });
	},
);

orderRouter.get(
	"/",
	async (
		req: Request<CustomerIdReqParams>,
		res: Response<GetOrdersByCustomerResBody>,
	) => {
		const { customerId } = req.params;

		const customer = await customerService.getCustomerById(Number(customerId));
		if (customer === null) {
			throw new AppError("Error! Customer not found!", 404);
		}

		const data = await orderService.getOrdersByCustomer(customer);

		if (data === null)
			throw new AppError("Orders for this customer not found", 404);

		res.json({ data });
	},
);

orderRouter.patch(
	"/:orderId",
	async (
		req: Request<OrderIdReqParams>,
		res: Response,
	) => {
		const { customerId, orderId } = req.params;

		const customer = await customerService.getCustomerById(Number(customerId));
		if (customer === null) {
			throw new AppError("Error! Customer not found!", 404);
		}

		const order = await orderService.getOrderById(Number(orderId));
		if (order === null) {
			throw new AppError("Order not found!", 404);
		}

		if (order.customer.id !== customer.id) {
			throw new AppError(
				`Not found order #${orderId} for customer #${customer.name}`,
				404,
			);
		}

		orderService.updateOrderStatus(order.id);

		res.sendStatus(200);
	},
);

export default orderRouter;
