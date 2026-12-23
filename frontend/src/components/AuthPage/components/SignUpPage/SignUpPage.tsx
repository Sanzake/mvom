import { yupResolver } from "@hookform/resolvers/yup";
import {
	Button,
	Checkbox,
	FormControlLabel,
	Stack,
	TextField,
} from "@mui/material";
import { isAxiosError } from "axios";
import type { ChangeEvent, FC } from "react";
import { Controller, useForm } from "react-hook-form";
import { useCreateUser } from "./hooks/useCreateUser.mutatuion";
import {
	defaultValues,
	type SignUpForm,
	signUpSchema,
} from "./signUpPage.config";

type Props = {
	navigateToLogin: (newValue: string) => void
}

export const SignUpPage: FC<Props> = ({navigateToLogin}) => {
	const { handleSubmit, control, reset, watch } = useForm<SignUpForm>({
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
			navigateToLogin("1")
			reset();
		} catch (error) {
			if (isAxiosError(error)) {
				alert(`Something went wrong, ${error.response?.data}`);
			} else {
				alert("Something went wrong");
			}
		}
	};

	const isTermsAccepted = watch("acceptTermsConditions");

	return (
		<Stack spacing={4}>
			<Controller
				control={control}
				name="name"
				render={({ field, fieldState }) => (
					<TextField {...field} label="Enter your full name" error={!!fieldState.error} helperText={fieldState.error?.message} />
				)}
			/>

			<Controller
				control={control}
				name="email"
				render={({ field, fieldState }) => (
					<TextField {...field} label="Enter your email" error={!!fieldState.error} helperText={fieldState.error?.message} />
				)}
			/>

			<Controller
				control={control}
				name="password"
				render={({ field, fieldState }) => (
					<TextField {...field} type="password" label="Enter your password" error={!!fieldState.error} helperText={fieldState.error?.message} />
				)}
			/>

			<Controller
				control={control}
				name="passwordConfirmation"
				render={({ field, fieldState }) => (
					<TextField {...field} type="password" label="Confirm your password" error={!!fieldState.error} helperText={fieldState.error?.message} />
				)}
			/>

			<Controller
				control={control}
				name="isVendor"
				render={({ field }) => (
					<FormControlLabel
						label="I want to become a vendor"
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
				)}
			/>

			<Controller
				control={control}
				name="acceptTermsConditions"
				render={({ field }) => (
					<FormControlLabel
						label="I agree to the Terms & Conditions"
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
				)}
			/>

			<Button
				variant="contained"
				onClick={handleSubmit(onSubmit)}
				disabled={!isTermsAccepted}
			>
				Create Account
			</Button>
		</Stack>
	);
};
