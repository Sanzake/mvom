import { AppDataSource } from "../data-source";
import { Address } from "../entities/Address.entity";

const addressRepository = AppDataSource.getRepository(Address);

export default addressRepository;
