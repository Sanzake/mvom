import type { GridColDef } from "@mui/x-data-grid";
import type { Vendor } from "../../../../../../shared/types/vendor/vendor.type";

export type Props = {
	vendor: Vendor;
};

export type ProductRow = Vendor["products"][number];

export const columns: GridColDef<ProductRow>[] = [
	{
		field: "name",
		headerName: "Product Name",
		width: 250,
	},
	{
		field: "price",
		headerName: "Price",
		type: "number",
		width: 250,
	},
	{
		field: "amount",
		headerName: "Amount",
		type: "number",
		width: 250,
	},
];
