import type { Customer } from "../../../shared/types/customer/customer.type";
import type { User } from "../entities/User.entity";
import customerRepository from "../repository/customer.repository";

const getAllCustomers = (): Promise<Customer[]> =>
	customerRepository.find({ relations: { addresses: true } });

const getCustomerById = (id: number): Promise<Customer | null> =>
	customerRepository.findOne({where: { id }, relations: {cart: {cartItems: true}}});

const create = (user: User): Promise<Customer> =>
	customerRepository.save({
		name: user.name,
		email: user.email,
		user: user,
		cart: {},
	});

const updateCustomer = (customerId: number, newName: string, newEmail: string) => {
	customerRepository.update({id: customerId}, {name: newName, email: newEmail})	
}

export default {
	getAllCustomers,
	getCustomerById,
	create,
	updateCustomer
};
