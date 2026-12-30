import { Box, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import type { FC } from "react";
import { columns, type Props } from "./ProductsDashboard.config";


export const ProductsDashboard: FC<Props> = ({ vendor }) => {
	return (
		<Box>
      <Typography variant="h5">My Products</Typography>
			<DataGrid columns={columns} rows={vendor.products} />
		</Box>
	);
};
