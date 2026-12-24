import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import type { AddItemToCartReqBody } from "../../../../../shared/types/cart/addItemToCart.type";

const addToCartLink = "http://localhost:8765/cart";

const addToCart = async (data: AddItemToCartReqBody) => {
	const token = localStorage.getItem("token");

	const response = await axios.post(
		addToCartLink,
		{
			productId: data.productId,
			quantity: data.quantity,
		},
		{
			headers: {
				Authorization: `Bearer ${token}`,
			},
		},
	);
	return response.status;
};

export const useAddToCart = () => {
	return useMutation({ mutationFn: addToCart });
};
