import { Box, Card, Typography } from "@mui/material";
import type { FC } from "react";
import type { Order } from "../../../../../../shared/types/order/order.type";
import styles from "./ordersTab.style"

type Props = {
	orders: Order[] | undefined;
};

export const OrdersTab: FC<Props> = ({ orders }) => {
	if (!orders) return <p>No orders</p>;
	return (
		<Box sx={styles.cardHolder}>
			{orders.map((order) => (
				<Card key={order.id} sx={styles.card}>
                    <Typography variant="h5">Order #{order.id}</Typography>
                    <Typography variant="body2">{new Date(order.createdAt).toLocaleDateString()}</Typography>
                    <Typography variant="h6">Order Status - {order.status}</Typography>
                    <Typography variant="body1">Order items</Typography>
					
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
