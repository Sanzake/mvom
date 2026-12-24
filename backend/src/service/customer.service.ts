import type { InsertResult } from "typeorm";
import type { Customer } from "../../../shared/types/customer/customer.type";
import type { User } from "../entities/User.entity";
import customerRepository from "../repository/customer.repository";

const getAllCustomers = (): Promise<Customer[]> =>
	customerRepository.find({ relations: { addresses: true } });

const getCustomerById = (id: number): Promise<Customer | null> =>
	customerRepository.findOneBy({ id });

const create = (user: User): Promise<InsertResult> =>
	customerRepository.insert({
		name: user.name,
		email: user.email,
		user: user,
		cart: {products: []}
	});

export default {
	getAllCustomers,
	getCustomerById,
	create,
};
