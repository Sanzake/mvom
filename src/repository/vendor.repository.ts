import { AppDataSource } from "../data-source";
import { Vendor } from "../entities/Vendor.entity";

const vendorRepository = AppDataSource.getRepository(Vendor);

export default vendorRepository;
