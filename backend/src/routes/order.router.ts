import { type Request, type Response, Router } from "express";
import { AppError } from "../config/appError.config";
import orderService from "../service/order.service";
import { verifyToken } from "../utils/token.util";

const orderRouter = Router();

orderRouter.post("/", async (req: Request, res: Response) => {
	const token = req.headers.authorization;
	if (!token) throw new AppError("Authorization header required", 401);

	const { userId } = verifyToken(token.slice(7));

	await orderService.create(Number(userId));

	res.sendStatus(201);
});

// orderRouter.get(
// 	"/:orderId",
// 	async (req: Request<OrderIdReqParams>, res: Response<GetOrderResBody>) => {
// 		const { customerId, orderId } = req.params;

// 		const customer = await customerService.getCustomerById(Number(customerId));
// 		if (customer === null) {
// 			throw new AppError("Error! Customer not found!", 404);
// 		}

// 		const order = await orderService.getOrderById(Number(orderId));
// 		if (order === null) {
// 			throw new AppError("Order not found!", 404);
// 		}

// 		if (order.customer.id !== customer.id) {
// 			throw new AppError(
// 				`Not found order #${orderId} for customer #${customer.name}`,
// 				404,
// 			);
// 		}

// 		res.json({ data: order });
// 	},
// );

// orderRouter.get(
// 	"/",
// 	async (
// 		req: Request<CustomerIdReqParams>,
// 		res: Response<GetOrdersByCustomerResBody>,
// 	) => {
// 		const { customerId } = req.params;

// 		const customer = await customerService.getCustomerById(Number(customerId));
// 		if (customer === null) {
// 			throw new AppError("Error! Customer not found!", 404);
// 		}

// 		const data = await orderService.getOrdersByCustomer(customer);

// 		if (data === null)
// 			throw new AppError("Orders for this customer not found", 404);

// 		res.json({ data });
// 	},
// );

// orderRouter.patch(
// 	"/:orderId",
// 	async (req: Request<OrderIdReqParams>, res: Response) => {
// 		const { customerId, orderId } = req.params;

// 		const customer = await customerService.getCustomerById(Number(customerId));
// 		if (customer === null) {
// 			throw new AppError("Error! Customer not found!", 404);
// 		}

// 		const order = await orderService.getOrderById(Number(orderId));
// 		if (order === null) {
// 			throw new AppError("Order not found!", 404);
// 		}

// 		if (order.customer.id !== customer.id) {
// 			throw new AppError(
// 				`Not found order #${orderId} for customer #${customer.name}`,
// 				404,
// 			);
// 		}

// 		orderService.updateOrderStatus(order.id);

// 		res.sendStatus(200);
// 	},
// );

export default orderRouter;
