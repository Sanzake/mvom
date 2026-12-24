import { Box, Card, CardContent, CardMedia, Typography } from "@mui/material";
import type { FC } from "react";
import type { Product } from "../../../../shared/types/product/product.type";
import { productCardWrapper } from "./productGrid.style";

type Props = {
	products: Product[];
};

export const ProductGrid: FC<Props> = ({ products }) => (
	<Box sx={productCardWrapper}>
		{products.length ? products?.map((product) => (
			<Card key={product.id}>
				<CardMedia
					component="img"
					height="190px"
					image={`https://picsum.photos/seed/${product.id}/250/190`}
					alt="random image"
				/>
				<CardContent>
					<Typography variant="subtitle2">by {product.vendor.name}</Typography>
					<Typography variant="h5">{product.name}</Typography>
					<Typography variant="h3">${product.price}</Typography>
					{product.tags.map((tag) => (
						<Typography key={tag.id} variant="subtitle1">
							{tag.name}
						</Typography>
					))}
				</CardContent>
			</Card>
		)) : <Typography variant="h3">Products not found!</Typography>}
	</Box>
);
