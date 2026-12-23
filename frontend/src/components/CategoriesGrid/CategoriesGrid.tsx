import { Box, Card, CardContent, CardMedia, Typography } from "@mui/material";
import type { FC } from "react";
import type { ProductCategory } from "../../../../shared/enum/productCategory.enum";
import { cardHover, categoriesGrid, categoriesWrapper, currentCard } from "./categoriesGrid.style";
import { useGetCategories } from "./hooks/useGetCategories.query";

type Props = {
    currentCategory: ProductCategory | undefined
	chooseCategory: (category: ProductCategory) => void;
};

export const CategoriesGrid: FC<Props> = ({ currentCategory, chooseCategory }) => {
	const { categories, isLoading, error } = useGetCategories();

    if (isLoading) return <p>Loading</p>
    if (error) return <p>ERROR!</p>

	return (
		<Box sx={categoriesGrid}>
			<Typography variant="h4">Browse by category</Typography>
			<Box sx={categoriesWrapper}>
				{categories.map((category) => (
					<Card key={category} onClick={() => chooseCategory(category)} sx={[cardHover, category === currentCategory && currentCard]}>
						<CardMedia
							component="img"
							height="190px"
							image={`https://picsum.photos/seed/${category}/250/190`}
							alt="random image"
						/>
						<CardContent>
							<Typography variant="h5">{category}</Typography>
						</CardContent>
					</Card>
				))}
			</Box>
		</Box>
	);
};
