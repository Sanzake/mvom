import type { InsertResult } from "typeorm/browser";
import type { User } from "../../../shared/types/user/user.type";
import type { Vendor } from "../../../shared/types/vendor/vendor.type";
import vendorRepository from "../repository/vendor.repository";

const getById = (vendorId: number): Promise<Vendor | null> =>
	vendorRepository.findOne({ where: { id: vendorId } });

const create = (user: User): Promise<InsertResult> =>
	vendorRepository.insert({
		name: user.name,
		email: user.email,
		user: user,
	});

export default { getById, create };
