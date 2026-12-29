import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import type { CreateAddressBody } from "../../../../../../../shared/types/address/createAddressBody.type";
import { getAddressQueryKey } from "./useGetAddresses.query";

const createAddressLink = "http://localhost:8765/address";

const createAddress = async (data: CreateAddressBody) => {
	const response = await axios.post(
		createAddressLink,
		{ 
            address: {
                country: data.country,
                city: data.city,
                street: data.street,
                building: data.building,
            }
		},
		{
			headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
		},
	);
	return response.status;
};

export const useCreateAddressMutation = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: createAddress,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: getAddressQueryKey() });
		},
	});
};
