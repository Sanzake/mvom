import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

const createOrderLink = "http://localhost:8765/order";

const createOrder = async () => {
	const response = await axios.post(
		createOrderLink,
		{},
		{
			headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
		},
	);
	return response.status;
};

export const useCreateOrder = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: createOrder,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["cart"] });
		},
	});
};
