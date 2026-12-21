import type { CustomerIdReqParams } from "../customer/CustomerIdReqParams.type";

export type AddressIdReqParams = {
	addressId: string;
} & CustomerIdReqParams;
