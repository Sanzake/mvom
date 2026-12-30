import { Box, Card, Typography } from "@mui/material";
import type { FC } from "react";
import type { Vendor } from "../../../../../../shared/types/vendor/vendor.type";

type Props = {
	vendor: Vendor;
};

export const Dashboard: FC<Props> = ({ vendor }) => {
	return (
		<Box>
            <Card>
			    <Typography variant="body1">{vendor.products.length}</Typography>
			    <Typography variant="h6">Total Products</Typography>
            </Card>
		</Box>
	);
};
