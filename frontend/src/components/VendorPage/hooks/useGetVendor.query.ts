import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { Vendor } from "../../../../../shared/types/vendor/vendor.type";

const vendorLink = "http://localhost:8765/vendor";

const GET_VENDOR_QUERY_KEY = "getVendorQueryKey";

export const getVendorQueryKey = () => [GET_VENDOR_QUERY_KEY];

const getVendor = async () =>
	(
		await axios.get(vendorLink, {
			headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
		})
	).data.vendor;

export const useGetVendorQuery = () =>
	useQuery<Vendor>({
		queryKey: getVendorQueryKey(),
		queryFn: getVendor,
	});
