import type { Address } from "./address.type";

export type CreateAddressBody = Pick<Address, "country" | "city" | "street" | "building">;
