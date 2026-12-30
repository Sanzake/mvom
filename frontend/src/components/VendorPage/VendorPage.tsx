import { Box, Button, Typography } from "@mui/material";
import { useState } from "react";
import { AddNewProductDialog } from "./components/AddNewProductDialog/AddNewProductDialog";
import { Dashboard } from "./components/Dashboard/Dashboard";
import { ProductsDashboard } from "./components/ProductsDashboard/ProductsDashboard";
import { useGetVendorQuery } from "./hooks/useGetVendor.query";

export const VendorPage = () => {
	const { data: vendor, error, isLoading } = useGetVendorQuery();

	const [open, setOpen] = useState(false);

	const handleOpen = () => setOpen(true);

	if (error) return <p>{error.message}</p>;
	if (isLoading) return <p>Loading</p>;
	if (!vendor) return <p>Vendor not found!</p>;

	return (
		<Box>
			<Box>
				<Typography variant="h4">Vendor Dashboard</Typography>

				<Button variant="contained" onClick={handleOpen}>
					Add New Product
				</Button>

				<AddNewProductDialog open={open} setOpen={setOpen} />
			</Box>
			<Box>
				<Dashboard vendor={vendor} />
			</Box>

			<Box>
				<ProductsDashboard vendor={vendor}/>
			</Box>
		</Box>
	);
};
