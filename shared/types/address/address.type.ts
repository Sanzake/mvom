import type { Customer } from "../customer/customer.type";

export type Address = {
	id: number;
	owner: Customer;
	country: string;
	city: string;
	street: string;
	building: string;
	createdAt: Date;
	deletedAt: Date | null;
};
