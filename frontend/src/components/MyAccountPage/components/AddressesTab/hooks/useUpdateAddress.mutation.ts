import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import type { CreateAddressBody } from "../../../../../../../shared/types/address/createAddressBody.type";
import { getAddressQueryKey } from "./useGetAddresses.query";

const createAddressLink = "http://localhost:8765/address";

type UpdateAddressVariables = {
    addressId: number;
    address: CreateAddressBody;
};

const updateAddress = async ({address, addressId}: UpdateAddressVariables):Promise<number> => {
    
	const response = await axios.patch(
		`${createAddressLink}/${addressId}`,
		{ 
            address: {
                country: address.country,
                city: address.city,
                street: address.street,
                building: address.building,
            }
		},
		{
			headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
		},
	);
	return response.status;
};

export const useUpdateAddressMutation = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: updateAddress,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: getAddressQueryKey() });
		},
	});
};
