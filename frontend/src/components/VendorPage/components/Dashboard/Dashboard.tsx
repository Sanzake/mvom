import { Box, Card, Typography } from "@mui/material";
import { type FC, useMemo } from "react";
import type { Vendor } from "../../../../../../shared/types/vendor/vendor.type";

type Props = {
	vendor: Vendor;
};

export const Dashboard: FC<Props> = ({ vendor }) => {
	const products = vendor.products

	const ordersTotal = useMemo(() => {
		const uniqueOrderIds = new Set<string | number>();

		products.forEach((product) => {
			product.orderItems?.forEach((item) => {
			if (item.order.id) {
				uniqueOrderIds.add(item.order.id);
			}
			});
		});

		return uniqueOrderIds.size;
		}, [products]);

	const revenueTotal = useMemo(() => {
		return products.reduce((total, product) => {
			const productRevenue = product.orderItems.reduce((sum, item) => {
				const price = Number(product.price);
				const quantity = Number(item.quantity)
				return sum + price * quantity;
			}, 0);

			return total + productRevenue;
		}, 0);
		}, [products]);

	
	return (
		<Box>
			<Card>
				<Typography variant="body1">{vendor.products.length}</Typography>
				<Typography variant="h6">Total Products</Typography>
			</Card>
			<Card>
				<Typography variant="body1">$ {revenueTotal}</Typography>
				<Typography variant="h6">Total Revenue</Typography>
			</Card>
			<Card>
				<Typography variant="body1">{ordersTotal}</Typography>
				<Typography variant="h6">Total Orders</Typography>
			</Card>
		</Box>
	);
};
