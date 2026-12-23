import { Box, Card, CardContent, CardMedia, Typography } from '@mui/material'
import { useGetProducts } from './hooks/useGetProducts.query'
import { productCardWrapper } from './productsPage.style'

export const ProductsPage = () => {
    const {products, isLoading, error} = useGetProducts()
    
    if(isLoading) return <p>Loading...</p>
    if(error) return <p>ERROR!</p>

    return (
        <Box sx={productCardWrapper}>
            {products?.map((product) => (
                <Card key={product.id}>
                    <CardMedia
                        component="img"
                        height="190px"
                        image={`https://picsum.photos/seed/${product.id}/250/190`}
                        alt="random image"
                    />
                    <CardContent>
                        <Typography variant='subtitle2'>by {product.vendor.name}</Typography>
                        <Typography variant='h5'>{product.name}</Typography>
                        <Typography variant='h3'>${product.price}</Typography>
                        {product.tags.map((tag) => <Typography key={tag.id} variant='subtitle1'>{tag.name}</Typography>)}
                    </CardContent>
                </Card>
            ))}        
        </Box>
    )
}
