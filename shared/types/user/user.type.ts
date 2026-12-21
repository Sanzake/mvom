import type { Customer } from "../customer/customer.type";
import type { Vendor } from "../vendor/vendor.type";

export type User = {
	id: number;
	name: string;
	email: string;
	passwordHash: string;
	role: string;
	customer: Customer | null;
	vendor: Vendor | null;
	createdAt: Date;
	deletedAt: Date | null;
};
