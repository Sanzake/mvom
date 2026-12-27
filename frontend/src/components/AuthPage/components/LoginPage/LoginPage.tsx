import { yupResolver } from "@hookform/resolvers/yup";
import {
	Button,
	Checkbox,
	FormControlLabel,
	Stack,
	TextField,
} from "@mui/material";
import type { ChangeEvent } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import type { LoginUserData } from "../../../../../../shared/types/user/LoginUser.type";
import { useUserStore } from "../../../../store/useUserStore";
import { useLoginUser } from "./hooks/useLoginUser.mutation";
import { defaultValues, loginSchema } from "./loginPage.config";

type LoginForm = LoginUserData & { rememberMe: boolean };

export const LoginPage = () => {
	const { handleSubmit, control, reset } = useForm<LoginForm>({
		resolver: yupResolver(loginSchema),
		defaultValues,
	});

	const navigate = useNavigate();

	const { mutateAsync: loginUser } = useLoginUser();

	const { setIsVendor } = useUserStore();

	const onSubmit = async (data: LoginUserData) => {
		const response = await loginUser({
			email: data.email,
			password: data.password,
		});
		localStorage.setItem("token", response.data.token);

		if (response.data.isVendor) {
			setIsVendor(true);
		} else {
			setIsVendor(false);
		}

		navigate("/");
		// note: add logic to remember me
		reset();
	};

	return (
		<Stack spacing={4}>
			<Controller
				control={control}
				name="email"
				render={({ field, fieldState }) => (
					<TextField
						{...field}
						label="Enter your email"
						error={!!fieldState.error}
						helperText={fieldState.error?.message}
					/>
				)}
			/>

			<Controller
				control={control}
				name="password"
				render={({ field, fieldState }) => (
					<TextField
						{...field}
						type="password"
						label="Enter your password"
						error={!!fieldState.error}
						helperText={fieldState.error?.message}
					/>
				)}
			/>

			<Controller
				control={control}
				name="rememberMe"
				render={({ field }) => (
					<FormControlLabel
						label="Remember me"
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

			<Button variant="contained" onClick={handleSubmit(onSubmit)}>
				Login
			</Button>
		</Stack>
	);
};
