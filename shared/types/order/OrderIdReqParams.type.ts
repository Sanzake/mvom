import type { CustomerIdReqParams } from "../customer/CustomerIdReqParams.type";

export type OrderIdReqParams = {
	orderId: string;
} & CustomerIdReqParams;
