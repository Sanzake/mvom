import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { GetCategoriesResBody } from "../../../../../shared/types/category/getCategories.type";

const categoriesLink = "http://localhost:8765/category";

const queryKey = "categories";

const getCategories = async () => (await axios.get(categoriesLink)).data;

export const useGetCategories = () => {
	const {
		data: categories = [],
		isLoading,
		error,
	} = useQuery({
		queryKey: [queryKey],
		queryFn: getCategories,
		select: (response: GetCategoriesResBody) => response.categories,
	});

	return { categories, isLoading, error };
};
