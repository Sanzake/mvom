import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button, Card, Stack, TextField, Typography } from "@mui/material";
import { isAxiosError } from "axios";
import type { FC } from "react";
import { Controller, useForm } from "react-hook-form";
import type { User } from "../../../../../../shared/types/user/user.type";
import { useUpdateUserMutation } from "../../hooks/useUpdateUser.mutation";
import { type userForm, userSchema } from "../../myAccountPage.config";
import styles from "./profileTab.style"

type Props = {
	user: User | undefined;
};

export const ProfileTab: FC<Props> = ({ user }) => {
	const usersValues = { name: user?.name ?? "", email: user?.email ?? "" };

	const { handleSubmit, control } = useForm<userForm>({
		resolver: yupResolver(userSchema),
		values: usersValues,
	});
	const { mutateAsync: updateUser } = useUpdateUserMutation();

	const onSubmit = async (data: userForm) => {
		try {
			await updateUser({ newName: data.name, newEmail: data.email });
			alert("User updated!");
		} catch (error) {
			if (isAxiosError(error)) {
				alert(`Something went wrong, ${error.response?.data}`);
			} else {
				alert("Something went wrong");
			}
		}
	};
	return (
		<Box>
			<Card>
				<Box sx={styles.tabHeader}>
					<Typography variant="h6">Name - {user?.name}</Typography>
					<Typography variant="body1">Email - {user?.email}</Typography>
				</Box>
				<Stack spacing={4} sx={styles.mainContent}>
					<Controller
						control={control}
						name="name"
						render={({ field, fieldState }) => (
							<TextField
								{...field}
								label="Name"
								error={!!fieldState.error}
								helperText={fieldState.error?.message}
							/>
						)}
					/>

					<Controller
						control={control}
						name="email"
						render={({ field, fieldState }) => (
							<TextField
								{...field}
								label="Email"
								error={!!fieldState.error}
								helperText={fieldState.error?.message}
							/>
						)}
					/>
					<Button variant="contained" onClick={handleSubmit(onSubmit)}>
						Save Changes
					</Button>
				</Stack>
			</Card>
		</Box>
	);
};
