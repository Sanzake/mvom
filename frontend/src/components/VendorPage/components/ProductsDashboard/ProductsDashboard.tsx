import { Box, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import type { FC } from "react";
import styles from "./productDashboard.style";
import { columns, type Props } from "./productsDashboard.config";

export const ProductsDashboard: FC<Props> = ({ vendor }) => {
	return (
		<Box sx={styles.gridHolder}>
			<Typography variant="h5">My Products</Typography>
			<DataGrid columns={columns} rows={vendor.products} sx={styles.productsTable}/>
		</Box>
	);
};
