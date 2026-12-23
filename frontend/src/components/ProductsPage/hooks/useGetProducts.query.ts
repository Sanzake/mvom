import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { GetProductsResBody } from "../../../../../shared/types/product/getProducts.type";

const productsLink = "http://localhost:8765/product";

const queryKey = "products";

const getProducts = async () => (await axios.get(productsLink)).data;

export const useGetProducts = () => {
	const {
		data: products = [],
		isLoading,
		error,
	} = useQuery({
		queryKey: [queryKey],
		queryFn: getProducts,
		select: (response: GetProductsResBody) => response.products,
	});

	return { products, isLoading, error };
};
