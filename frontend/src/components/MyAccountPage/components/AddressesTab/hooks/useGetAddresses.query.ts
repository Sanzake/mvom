import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { Address } from "../../../../../../../shared/types/address/address.type";

const addressUrl = "http://localhost:8765/address";

const GET_ADDRESS_QUERY_KEY = "getAddressQueryKey";

export const getAddressQueryKey = () => [GET_ADDRESS_QUERY_KEY];

const getAddress = async () =>
	(
		await axios.get(addressUrl, {
			headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
		})
	).data.addresses;

export const useGetAddressesQuery = () =>
	useQuery<Address[]>({
		queryKey: getAddressQueryKey(),
		queryFn: getAddress,
	});
