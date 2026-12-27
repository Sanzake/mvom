export type ChangeQuantityReqParams = {
	cartItemId: number;
};

export type ChangeQuantityReqBody = {
	newQuantity: number;
};

export type ChangeQuantityReq = ChangeQuantityReqBody & ChangeQuantityReqParams;
