import type { Customer } from "../../../shared/types/customer/customer.type";
import customerRepository from "../repository/customer.repository";

const getAllCustomers = (): Promise<Customer[]> =>
	customerRepository.find({ relations: { addresses: true } });

const getCustomerById = (id: number): Promise<Customer | null> =>
	customerRepository.findOneBy({ id });

export default {
	getAllCustomers,
	getCustomerById,
};
