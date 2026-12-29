import type { InsertResult } from "typeorm";
import type { UpdateResult } from "typeorm/browser";
import type { Address } from "../../../shared/types/address/address.type";
import type { CreateAddressBody } from "../../../shared/types/address/createAddressBody.type";
import type { Customer } from "../../../shared/types/customer/customer.type";
import addressRepository from "../repository/address.repository";

const insertAddress = (
	address: CreateAddressBody,
	customer: Customer,
): Promise<InsertResult> =>
	addressRepository.insert({
		owner: customer,
		country: address.country,
		city: address.city,
		street: address.street,
		building: address.building,
	});

const getAddressById = (id: number): Promise<Address | null> =>
	addressRepository.findOne({ where: { id }, relations: { owner: true } });

const saveAddress = (address: Address): Promise<Address> =>
	addressRepository.save(address);

const getAllAddresses = (): Promise<Address[]> =>
	addressRepository.find({ relations: { owner: true } });

const update = (
	addressId: number,
	data: Partial<Address>,
): Promise<UpdateResult> => addressRepository.update(addressId, data);

const deleteAddress = (addressId: number) =>
	addressRepository.softDelete(addressId);

const getAddressesByCustomer = (customer: Customer): Promise<Address[]> =>
	addressRepository.find({
		where: { owner: { id: customer.id } },
		relations: { owner: true },
		order: { createdAt: "ASC" },
	});

export default {
	insertAddress,
	getAddressById,
	saveAddress,
	getAllAddresses,
	update,
	deleteAddress,
	getAddressesByCustomer,
};
