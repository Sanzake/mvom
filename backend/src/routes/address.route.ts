import type { AddressIdReqParams } from "@shared/types/address/addressIdReqParams.type";
import type { CreateAddressReqBody } from "@shared/types/address/createAddress.type";
import { type Request, type Response, Router } from "express";
import { AppError } from "../config/appError.config";
import { validate } from "../middlewares/validate.middleware";
import { createAddressBodySchema } from "../schemas/address.validation";
import addressService from "../service/address.service";
import userService from "../service/user.service";
import { verifyToken } from "../utils/token.util";

const addressRouter = Router();

addressRouter.get("/", async (req: Request, res: Response) => {
	const token = req.headers.authorization;
	if (!token) throw new AppError("Authorization header required", 401);

	const { userId, isVendor } = verifyToken(token.slice(7));

	if (isVendor) throw new AppError("Vendor don`t have addresses!", 404);

	const user = await userService.getUserById(userId);
	if (!user) throw new AppError("User not found!", 404);

	const customer = user.customer;
	if (!customer) throw new AppError("Customer not found!", 404);

	const addresses = await addressService.getAddressesByCustomer(customer);

	res.json({ addresses });
});

addressRouter.post(
	"/",
	validate(createAddressBodySchema),
	async (
		req: Request<unknown, unknown, CreateAddressReqBody>,
		res: Response,
	) => {
		const token = req.headers.authorization;
		if (!token) throw new AppError("Authorization header required", 401);

		const { userId, isVendor } = verifyToken(token.slice(7));

		if (isVendor) throw new AppError("Vendor don`t have addresses!", 404);

		const user = await userService.getUserById(userId);
		if (!user) throw new AppError("User not found!", 404);

		const customer = user.customer;
		if (!customer) throw new AppError("Customer not found!", 404);

		const address = req.body.address;

		await addressService.insertAddress(address, customer);

		res.sendStatus(201);
	},
);

addressRouter.patch(
	"/:addressId",
	validate(createAddressBodySchema),
	async (
		req: Request<AddressIdReqParams, unknown, CreateAddressReqBody>,
		res: Response,
	) => {
		const token = req.headers.authorization;
		if (!token) throw new AppError("Authorization header required", 401);

		const { userId, isVendor } = verifyToken(token.slice(7));

		if (isVendor) throw new AppError("Vendor don`t have addresses!", 404);

		const { addressId } = req.params;

		const user = await userService.getUserById(userId);
		if (!user) throw new AppError("User not found!", 404);

		const customer = user.customer;
		if (!customer) throw new AppError("Customer not found!", 404);

		const address = req.body.address;

		await addressService.update(Number(addressId), address);

		res.sendStatus(200);
	},
);

// addressRouter.patch(
// 	"/:addressId",
// 	validate(updateAddressBodySchema),
// 	async (
// 		req: Request<AddressIdReqParams, unknown, UpdateAddressReqBody>,
// 		res: Response,
// 	) => {
// 		const { userId, addressId } = req.params;
// 		const user = await userService.getUserById(Number(userId));
// 		if (!user) throw new AppError("ERROR! User not found!", 404);

// 		const customer = user.customer;
// 		if (customer === null) {
// 			throw new AppError("Error! Customer not found!", 404);
// 		}

// 		const address = await addressService.getAddressById(Number(addressId));
// 		if (address === null) {
// 			throw new AppError("Address not found!", 404);
// 		}

// 		if (address.owner.id !== customer.id) {
// 			throw new AppError(
// 				`Not found address #${addressId} for customer #${customer.name}`,
// 				404,
// 			);
// 		}

// 		await addressService.update(Number(addressId), req.body.address);

// 		res.sendStatus(200);
// 	},
// );

// addressRouter.delete(
// 	"/:addressId",
// 	async (req: Request<AddressIdReqParams>, res: Response) => {
// 		const { addressId } = req.params;

// 		await addressService.deleteAddress(Number(addressId));

// 		res.sendStatus(200);
// 	},
// );

// addressRouter.get(
// 	"/",
// 	async (
// 		req: Request<CustomerIdReqParams>,
// 		res: Response<GetAddressByCustomerResBody>,
// 	) => {
// 		const { userId } = req.params;
// 		const user = await userService.getUserById(Number(userId));
// 		if (!user) throw new AppError("ERROR! User not found!", 404);

// 		const customer = user.customer;
// 		if (customer === null) {
// 			throw new AppError("Error! Customer not found!", 404);
// 		}

// 		const addresses = await addressService.getAddressesByCustomer(customer);

// 		res.json({ addresses });
// 	},
// );

export default addressRouter;
