import { yupResolver } from "@hookform/resolvers/yup";
import { TabContext, TabList, TabPanel } from "@mui/lab";
import {
	Box,
	Button,
	Card,
	Stack,
	Tab,
	TextField,
	Typography,
} from "@mui/material";
import { isAxiosError } from "axios";
import { type SyntheticEvent, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useGetUserQuery } from "./hooks/useGetUser.query";
import { useUpdateUserMutation } from "./hooks/useUpdateUser.mutation";
import { type userForm, userSchema } from "./myAccountPage.config";

export const MyAccountPage = () => {
	const [value, setValue] = useState("1");

	const { data: user, isLoading, error } = useGetUserQuery();

	const handleChange = (_event: SyntheticEvent, newValue: string) => {
		setValue(newValue);
	};

	const usersValues = { name: user?.name ?? "", email: user?.email ?? "" };

	const { handleSubmit, control } = useForm<userForm>({
		resolver: yupResolver(userSchema),
		values: usersValues,
	});

	const { mutateAsync: updateUser } = useUpdateUserMutation();

	const onSubmit = async (data: userForm) => {
		try {
			await updateUser({newName: data.name, newEmail: data.email})
			alert("User updated!");
		} catch (error) {
			if (isAxiosError(error)) {
				alert(`Something went wrong, ${error.response?.data}`);
			} else {
				alert("Something went wrong");
			}
		}
	};

	if (isLoading) return <p>Loading</p>;
	if (error) return <p>ERROR!</p>;

	return (
		<Box>
			<Box>
				<Typography variant="h3">My Account</Typography>
				<Typography variant="h6">
					Manage your profile, addresses and orders
				</Typography>
			</Box>
			<Box>
				<Stack direction={"row"}>
					<Box>
						<TabContext value={value}>
							<Box sx={{ borderBottom: 1, borderColor: "divider" }}>
								<TabList
									aria-label="myAccountTabs"
									onChange={handleChange}
									centered
								>
									<Tab label="Profile" value="1" />
									<Tab label="Addresses" value="2" />
									<Tab label="Orders" value="3" />
								</TabList>
							</Box>

							<TabPanel value="1">
								<Box>
									<Card>
										<Typography variant="h4">My Account</Typography>
										<Typography variant="h6">name - {user?.name}</Typography>
										<Typography variant="body1">
											email - {user?.email}
										</Typography>
										<Stack spacing={4}>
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
											<Button
												variant="contained"
												onClick={handleSubmit(onSubmit)}
											>
												Save Changes
											</Button>
										</Stack>
									</Card>
								</Box>
							</TabPanel>
							<TabPanel value="2">
								<Box>asdd</Box>
							</TabPanel>
							<TabPanel value="3">
								<Box>asddd</Box>
							</TabPanel>
						</TabContext>
					</Box>
				</Stack>
			</Box>
		</Box>
	);
};
