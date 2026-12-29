import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button, Card, Stack, TextField, Typography } from "@mui/material";
import type { FC } from "react";
import { Controller, useForm } from "react-hook-form";
import type { CreateAddressBody } from "../../../../../../../shared/types/address/createAddressBody.type";
import { addressSchema } from "../AddressesTab";

type Props = {
	address: CreateAddressBody
    onSubmit: (data: CreateAddressBody) => Promise<void>
};

export const AddressCard: FC<Props> = ({ address, onSubmit }) => {
	const defaultValues = {
		country: address.country,
		city: address.city,
		street: address.street,
		building: address.building,
	};

	const { handleSubmit, control } = useForm<CreateAddressBody>({
		resolver: yupResolver(addressSchema),
		defaultValues,
	});

	return (
		<Box>
			<Card>
				<Typography variant="h6">Address</Typography>
				<Stack spacing={4} direction={"row"}>
					<Controller
						control={control}
						name="country"
						render={({ field, fieldState }) => (
							<TextField
								{...field}
								label="Country"
								error={!!fieldState.error}
								helperText={fieldState.error?.message}
							/>
						)}
					/>

					<Controller
						control={control}
						name="city"
						render={({ field, fieldState }) => (
							<TextField
								{...field}
								label="City"
								error={!!fieldState.error}
								helperText={fieldState.error?.message}
							/>
						)}
					/>

					<Controller
						control={control}
						name="street"
						render={({ field, fieldState }) => (
							<TextField
								{...field}
								label="Street"
								error={!!fieldState.error}
								helperText={fieldState.error?.message}
							/>
						)}
					/>

					<Controller
						control={control}
						name="building"
						render={({ field, fieldState }) => (
							<TextField
								{...field}
								label="Building"
								error={!!fieldState.error}
								helperText={fieldState.error?.message}
							/>
						)}
					/>
					<Button variant="contained" onClick={handleSubmit(onSubmit)}>
						Confirm
					</Button>
				</Stack>
			</Card>
		</Box>
	);
};
