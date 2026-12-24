import { Box, Card, CardContent, Typography } from "@mui/material";
import type { FC } from "react";
import type { ProductCategory } from "../../../../shared/enum/productCategory.enum";
import { cardHover, categoriesGrid, categoriesWrapper, categoryText, currentCard } from "./categoriesGrid.style";
import { useGetCategories } from "./hooks/useGetCategories.query";

type Props = {
    currentCategory: ProductCategory | undefined
	toggleCategory: (category: ProductCategory | undefined) => void;
};

export const CategoriesGrid: FC<Props> = ({ currentCategory, toggleCategory }) => {
	const { categories, isLoading, error } = useGetCategories();

    if (isLoading) return <p>Loading</p>
    if (error) return <p>ERROR!</p>

	return (
		<Box sx={categoriesGrid}>
			<Typography variant="h4">Browse by category</Typography>
			<Box sx={categoriesWrapper}>
				{categories.map((category) => (
					<Card key={category} onClick={() => toggleCategory(currentCategory === category ? undefined : category)} sx={[cardHover, category === currentCategory && currentCard]}>
						<CardContent>
							<Typography variant="button" sx={categoryText}>{category}</Typography>
						</CardContent>
					</Card>
				))}
			</Box>
		</Box>
	);
};
