import { AppDataSource } from "../data-source";
import { Customer } from "../entities/Customer.entity";

const customerRepository = AppDataSource.getRepository(Customer);

export default customerRepository;
