import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const cartLink = "http://localhost:8765/cart";

const queryKey = "cart";

const getCart = async () =>
	(
		await axios.get(cartLink, {
			headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
		})
	).data;

export const useGetCart = () => {
	const {
		data: cart,
		isLoading,
		error,
	} = useQuery({
		queryKey: [queryKey],
		queryFn: getCart,
		select: (response) => response.cart,
	});

	return { cart, isLoading, error };
};
