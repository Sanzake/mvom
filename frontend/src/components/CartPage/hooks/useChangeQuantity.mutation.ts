import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import type { ChangeQuantityReq } from "../../../../../shared/types/cart/changeQuantity.type";

const changeQuantityLink = "http://localhost:8765/cart";

const changeQuantity = async (data: ChangeQuantityReq) => {
	const response = await axios.patch(
		`${changeQuantityLink}/${data.cartItemId}`,
		{
			newQuantity: data.newQuantity,
		},
		{
			headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
		},
	);
	return response.status;
};

export const useChangeQuantity = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: changeQuantity,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["cart"] });
		},
	});
};
