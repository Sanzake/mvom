import { Box, Typography } from '@mui/material'
import { useGetCart } from './hooks/useGetCart.query'

export const CartPage = () => {
    const {cart, isLoading, error} = useGetCart()
    

    if (isLoading) return <p>Loading</p>
    if (error) return <p>ERROR!</p>

    const cartItems = cart.cartItems

    console.log(cartItems);
    
    return (
        <Box>
            <Box>
                <Typography variant="h4">Shopping Cart</Typography>
                <Typography variant="h4">Review your items before placing your order</Typography>
            </Box>
            <Box>
                <Typography variant="h4">Cart Items</Typography>
                <Box>

                </Box>
            </Box>
            <Box>
                <Typography variant="h4">Order Summary</Typography>

            </Box>
        </Box>
    )
}
