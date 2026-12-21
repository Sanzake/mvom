import type { Address } from "./address.type";

export type UpdateAddressReqBody = {
	address: Partial<Address>;
};
