import { Box, Button, Card, Divider, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";
import type { CartItem } from "../../../../shared/types/cartItem/cartItem.type";
import { cartItemsContainer, cartItemsHeader, cartPageHeader, changeQuantityButton, itemsCounter, mainContent, orderSummary, quantityContainer, summaryRow } from "./cartPage.style";
import { useChangeQuantity } from "./hooks/useChangeQuantity.mutation";
import { useGetCart } from "./hooks/useGetCart.query";

export const CartPage = () => {
	const { cart, isLoading, error } = useGetCart();
	const { mutateAsync: changeQuantity } = useChangeQuantity();

	if (isLoading) return <p>Loading</p>;
	if (error) return <p>ERROR!</p>;

	const cartItems: CartItem[] = cart.cartItems;

    const subtotal = cartItems.reduce((total, currentItem) => total + (currentItem.product.price) * currentItem.quantity, 0 )

	return (
		<Box>
			<Box sx={cartPageHeader}>
				<Typography variant="h4">Shopping Cart</Typography>
				<Typography variant="h6">
					Review your items before placing your order
				</Typography>
			</Box>
            <Box sx={mainContent}>
                <Card sx={cartItemsContainer}>
                    <Box sx={cartItemsHeader}>
                        <Typography variant="h4">Cart Items</Typography>
                        <Typography variant="body1" sx={itemsCounter}>{cartItems.length} items</Typography>
                    </Box>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>
                                    PRODUCT
                                </TableCell>
                                <TableCell>
                                    PRICE
                                </TableCell>
                                <TableCell>
                                    QUANTITY
                                </TableCell>
                                <TableCell>
                                    TOTAL
                                </TableCell>
                                <TableCell />
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {cartItems.map((cartItem) => (
                                <TableRow key={cartItem.id}>
                                    <TableCell>
                                        <Typography>
                                            {cartItem.product.name}
                                        </Typography>
                                        <Typography variant="body2">
                                            by {cartItem.product.vendor?.name}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>{cartItem.product.price} $</TableCell>
                                    <TableCell>
                                        <Box sx={quantityContainer}>
                                            <Button
                                                onClick={() =>
                                                    changeQuantity({
                                                        cartItemId: cartItem.id,
                                                        newQuantity: cartItem.quantity - 1,
                                                    })
                                                }
                                                variant="contained"
                                                size="small"
                                                color="secondary"
                                                sx={changeQuantityButton}
                                                >
                                                -
                                            </Button>
                                            {cartItem.quantity}
                                            <Button
                                                onClick={() =>
                                                    changeQuantity({
                                                        cartItemId: cartItem.id,
                                                        newQuantity: cartItem.quantity + 1,
                                                    })
                                                }
                                                variant="contained"
                                                size="small"
                                                color="secondary"
                                                sx={changeQuantityButton}
                                                >
                                                +
                                            </Button>
                                        </Box>
                                    </TableCell>
                                    <TableCell>
                                        {cartItem.quantity * cartItem.product.price}$
                                    </TableCell>
                                    <TableCell>
                                        <Button
                                            onClick={() =>
                                                changeQuantity({ cartItemId: cartItem.id, newQuantity: 0 })
                                            }
                                            variant="contained"
                                            size="small"
                                            color="error"
                                            >
                                            Remove
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </Card>

                <Card sx={orderSummary}>
                    <Typography variant="h5">Order Summary</Typography>
                        <Box sx={summaryRow}>
                            <Typography variant="body1">Subtotal</Typography>
                            <Typography variant="body1">${subtotal}</Typography>
                        </Box>
                        <Box sx={summaryRow}>
                            <Typography variant="body1">Tax (10%)</Typography>
                            <Typography variant="body1">${subtotal * 0.1}</Typography>
                        </Box>
                        <Box sx={summaryRow}>
                            <Typography variant="body1">Shipping</Typography>
                            <Typography variant="body1">Free</Typography>
                        </Box>
                        <Divider/>
                        <Box sx={summaryRow}>
                            <Typography variant="h6">Total</Typography>
                            <Typography variant="h6">${(subtotal * 1.1).toFixed(2)}</Typography>
                        </Box>
                    <Button variant="contained" color="secondary">Place Order</Button>
                </Card>
            </Box>
		</Box>
	);
};
