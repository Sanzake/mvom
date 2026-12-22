import { yupResolver } from "@hookform/resolvers/yup";
import {
	Button,
	Checkbox,
	FormControlLabel,
	Stack,
	TextField,
} from "@mui/material";
import { isAxiosError } from "axios";
import type { ChangeEvent } from "react";
import { Controller, useForm } from "react-hook-form";
import { useCreateUser } from "./hooks/useCreateUser.query";
import {
	defaultValues,
	type SignUpForm,
	signUpSchema,
} from "./signUpPage.config";

export const SignUpPage = () => {
	const { handleSubmit, control, reset } = useForm<SignUpForm>({
		resolver: yupResolver(signUpSchema),
		defaultValues,
	});

	const { mutateAsync: registerUser } = useCreateUser();

	const onSubmit = async (data: SignUpForm) => {
		try {
			await registerUser({
				name: data.name,
				email: data.email,
				password: data.password,
				role: data.isVendor ? "vendor" : "customer",
			});
			alert("User created!");
			reset();
		} catch (error) {
			
			if (isAxiosError(error)) {
				alert(`Something went wrong, ${error.response?.data}`);
			} else {
				alert("Something went wrong")
			}
		};
	}

	return (
		<Stack spacing={4}>
			<Controller
				control={control}
				name="name"
				render={({ field, fieldState }) => (
					<>
						<TextField {...field} label="Enter your full name" />
						{fieldState.error && <p>{fieldState.error.message}</p>}
					</>
				)}
			/>

			<Controller
				control={control}
				name="email"
				render={({ field, fieldState }) => (
					<>
						<TextField {...field} label="Enter your email" />
						{fieldState.error && <p>{fieldState.error.message}</p>}
					</>
				)}
			/>

			<Controller
				control={control}
				name="password"
				render={({ field, fieldState }) => (
					<>
						<TextField {...field} label="Enter your password" />
						{fieldState.error && <p>{fieldState.error.message}</p>}
					</>
				)}
			/>

			<Controller
				control={control}
				name="passwordConfirmation"
				render={({ field, fieldState }) => (
					<>
						<TextField {...field} label="Confirm your password" />
						{fieldState.error && <p>{fieldState.error.message}</p>}
					</>
				)}
			/>

			<Controller
				control={control}
				name="isVendor"
				render={({ field, fieldState }) => (
					<>
						<FormControlLabel
							label="Are you vendor?"
							control={
								<Checkbox
									{...field}
									checked={field.value}
									onChange={(event: ChangeEvent<HTMLInputElement>) =>
										field.onChange(event.target.checked)
									}
								/>
							}
						/>
						{fieldState.error && <p>{fieldState.error.message}</p>}
					</>
				)}
			/>

			<Button variant="contained" onClick={handleSubmit(onSubmit)}>
				Create Account
			</Button>
		</Stack>
	);
};
