import type { JSONSchemaType } from "ajv";
import type { CreateAddressReqBody } from "../../../shared/types/address/createAddress.type";

export const createAddressBodySchema: JSONSchemaType<CreateAddressReqBody> = {
	type: "object",
	properties: {
		address: {
			type: "object",
			properties: {
				country: { type: "string", minLength: 4, maxLength: 50 },
				city: { type: "string", minLength: 4, maxLength: 50 },
				street: { type: "string", minLength: 4, maxLength: 50 },
				building: { type: "string", minLength: 4, maxLength: 50 },
			},
			required: ["country", "city", "street", "building"],
		},
	},
	required: ["address"],
};

export const updateAddressBodySchema: JSONSchemaType<CreateAddressReqBody> = {
	type: "object",
	properties: {
		address: {
			type: "object",
			properties: {
				country: { type: "string", minLength: 4, maxLength: 50 },
				city: { type: "string", minLength: 4, maxLength: 50 },
				street: { type: "string", minLength: 4, maxLength: 50 },
				building: { type: "string", minLength: 4, maxLength: 50 },
			},
			required: [],
			minProperties: 1,
		},
	},
	required: ["address"],
};
