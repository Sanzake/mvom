import { Box, Card, Typography } from "@mui/material";
import type { FC } from "react";
import type { Order } from "../../../../../../shared/types/order/order.type";

type Props = {
	orders: Order[] | undefined;
};

export const OrdersTab: FC<Props> = ({ orders }) => {
	if (!orders) return <p>No orders</p>;
	return (
		<Box>
			{orders.map((order) => (
				<Card key={order.id}>
					Order #{order.id}
					{order.orderItems.map((orderItem) => (
						<Typography variant="body2" key={orderItem.id}>
							{orderItem.product.name} - {orderItem.quantity}
						</Typography>
					))}
				</Card>
			))}
		</Box>
	);
};
