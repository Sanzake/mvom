import {
	Box,
	Button,
	Card,
	CardContent,
	CardMedia,
	Typography,
} from "@mui/material";
import type { FC } from "react";
import type { Product } from "../../../../shared/types/product/product.type";
import { useGetUserQuery } from "../MyAccountPage/hooks/useGetUser.query";
import { useAddToCart } from "./hooks/useAddToCart.mutation";
import {
	addItemButton,
	card,
	cardContent,
	productCardWrapper,
	tags,
} from "./productGrid.style";

type Props = {
	products: Product[];
};

export const ProductGrid: FC<Props> = ({ products }) => {
	const { mutateAsync: addToCart } = useAddToCart();

	const isLogined = !!localStorage.getItem("token");

	const { data: user, isLoading, error } = useGetUserQuery(isLogined);

	if (error) return <p>{error.message}</p>;
	if (isLoading) return <p>Loading</p>;

	const handleAddToCart = (productId: number) => {
		addToCart({ productId, quantity: 1 });
	};

	return (
		<Box sx={productCardWrapper}>
			{products.length ? (
				products?.map((product) => (
					<Card key={product.id} sx={card}>
						<CardMedia
							component="img"
							height="190px"
							image={`https://picsum.photos/seed/${product.id}/250/190`}
							alt="random image"
						/>
						<CardContent sx={cardContent}>
							<Typography variant="subtitle2">
								by {product.vendor.name}
							</Typography>
							<Typography variant="h5">{product.name}</Typography>
							<Typography variant="h3">${product.price}</Typography>
							<Box sx={tags}>
								{product.tags.map((tag) => (
									<Typography key={tag.id} variant="subtitle1">
										{tag.name}
									</Typography>
								))}
							</Box>
							{isLogined && user?.role === "customer" && (
								<Button
									variant="contained"
									onClick={() => handleAddToCart(product.id)}
									color="secondary"
									size="large"
									sx={addItemButton}
								>
									Add to cart
								</Button>
							)}
						</CardContent>
					</Card>
				))
			) : (
				<Typography variant="h3">Products not found!</Typography>
			)}
		</Box>
	);
};
