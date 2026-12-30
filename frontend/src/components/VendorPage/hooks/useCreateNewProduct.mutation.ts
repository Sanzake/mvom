import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import type { AddProductForm } from "../VendorPage";
import { getVendorQueryKey } from "./useGetVendor.query";

const createNewProductLink = "http://localhost:8765/product";

const createNewProduct = async (data: AddProductForm) => {
	const token = localStorage.getItem("token");

	const response = await axios.post(
		createNewProductLink,
		{
			product: {
				name: data.name,
				price: data.price,
				amount: data.amount,
				category: data.category,
			},
		},
		{
			headers: {
				Authorization: `Bearer ${token}`,
			},
		},
	);
	return response.status;
};

export const useCreateNewProductMutation = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: createNewProduct,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: getVendorQueryKey() });
		},
	});
};
