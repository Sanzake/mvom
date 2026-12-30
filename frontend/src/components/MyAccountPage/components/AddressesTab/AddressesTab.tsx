import { Box, Typography } from "@mui/material";
import { isAxiosError } from "axios";
import { object, string } from "yup";
import type { CreateAddressBody } from "../../../../../../shared/types/address/createAddressBody.type";
import { AddressCard } from "./AddressCard/AddressCard";
import styles from "./addressesTab.style";
import { defaultAddress } from "./addressTab.config";
import { useCreateAddressMutation } from "./hooks/useCreateAddress.mutation";
import { useGetAddressesQuery } from "./hooks/useGetAddresses.query";
import { useUpdateAddressMutation } from "./hooks/useUpdateAddress.mutation";

export const addressSchema = object({
	country: string().required("Country is required!"),
	city: string().required("City is required!"),
	street: string().required("Street is required!"),
	building: string().required("Building is required!"),
});

export const AddressesTab = () => {
	const { data: addresses, isLoading, error } = useGetAddressesQuery();

	const { mutateAsync: createAddress } = useCreateAddressMutation();
	const { mutateAsync: updateAddress } = useUpdateAddressMutation();

	const onSubmitCreateAddress = async (data: CreateAddressBody) => {
		try {
			await createAddress({
				country: data.country,
				city: data.city,
				street: data.street,
				building: data.building,
			});
			alert("Address added!");
		} catch (error) {
			if (isAxiosError(error)) {
				alert(`Something went wrong, ${error.response?.data}`);
			} else {
				alert("Something went wrong");
			}
		}
	};

	const onSubmitUpdateAddress = async (
		data: CreateAddressBody,
		addressId: number,
	) => {
		try {
			await updateAddress({
				address: {
					country: data.country,
					city: data.city,
					street: data.street,
					building: data.building,
				},
				addressId,
			});
			alert("Address updated!");
		} catch (error) {
			if (isAxiosError(error)) {
				alert(`Something went wrong, ${error.response?.data}`);
			} else {
				alert("Something went wrong");
			}
		}
	};

	if (isLoading) return <p>Loading</p>;
	if (error) return <p>{error.message}</p>;
	if (!addresses) return <p>Addresses not found</p>;

	return (
		<Box>
			<Box sx={styles.cardHolder}>
				<Typography variant="h6">My Addresses</Typography>
				{addresses.map((address) => (
					<AddressCard
						address={address}
						key={address.id}
						onSubmit={(data) => onSubmitUpdateAddress(data, address.id)}
					/>
				))}
			</Box>
			<Box sx={styles.cardHolder}>
				<Typography variant="h6">Add new address</Typography>

				<AddressCard
					address={defaultAddress}
					onSubmit={onSubmitCreateAddress}
				/>
			</Box>
		</Box>
	);
};
