import { type Request, type Response, Router } from "express";
import type { AddressIdReqParams } from "../../../shared/types/address/addressIdReqParams.type";
import type { CreateAddressReqBody } from "../../../shared/types/address/createAddress.type";
import type { GetAddressByCustomerResBody } from "../../../shared/types/address/getAddressesByCustomer.type";
import type { UpdateAddressReqBody } from "../../../shared/types/address/updateAddress.type";
import type { CustomerIdReqParams } from "../../../shared/types/customer/CustomerIdReqParams.type";
import { AppError } from "../config/appError.config";
import { validate } from "../middlewares/validate.middleware";
import {
	createAddressBodySchema,
	updateAddressBodySchema,
} from "../schemas/address.validation";
import addressService from "../service/address.service";
import userService from "../service/user.service";

const addressRouter = Router({ mergeParams: true });

addressRouter.post(
	"/",
	validate(createAddressBodySchema),
	async (
		req: Request<CustomerIdReqParams, unknown, CreateAddressReqBody>,
		res: Response,
	) => {
		const { userId } = req.params;
		const user = await userService.getUserById(Number(userId));
		if (!user) throw new AppError("ERROR! User not found!", 404);

		const customer = user.customer;
		if (customer === null) {
			throw new AppError("Error! Customer not found!", 404);
		}

		const address = req.body.address;

		await addressService.insertAddress(address, customer);

		res.sendStatus(201);
	},
);

addressRouter.patch(
	"/:addressId",
	validate(updateAddressBodySchema),
	async (
		req: Request<AddressIdReqParams, unknown, UpdateAddressReqBody>,
		res: Response,
	) => {
		const { userId, addressId } = req.params;
		const user = await userService.getUserById(Number(userId));
		if (!user) throw new AppError("ERROR! User not found!", 404);

		const customer = user.customer;
		if (customer === null) {
			throw new AppError("Error! Customer not found!", 404);
		}

		const address = await addressService.getAddressById(Number(addressId));
		if (address === null) {
			throw new AppError("Address not found!", 404);
		}

		if (address.owner.id !== customer.id) {
			throw new AppError(
				`Not found address #${addressId} for customer #${customer.name}`,
				404,
			);
		}

		await addressService.update(Number(addressId), req.body.address);

		res.sendStatus(200);
	},
);

addressRouter.delete(
	"/:addressId",
	async (req: Request<AddressIdReqParams>, res: Response) => {
		const { addressId } = req.params;

		await addressService.deleteAddress(Number(addressId));

		res.sendStatus(200);
	},
);

addressRouter.get(
	"/",
	async (
		req: Request<CustomerIdReqParams>,
		res: Response<GetAddressByCustomerResBody>,
	) => {
		const { userId } = req.params;
		const user = await userService.getUserById(Number(userId));
		if (!user) throw new AppError("ERROR! User not found!", 404);

		const customer = user.customer;
		if (customer === null) {
			throw new AppError("Error! Customer not found!", 404);
		}

		const addresses = await addressService.getAddressesByCustomer(customer);

		res.json({ addresses });
	},
);

export default addressRouter;
