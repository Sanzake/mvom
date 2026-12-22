import { boolean, type InferType, object, ref, string } from "yup";

export const signUpSchema = object({
	name: string().required("Name is required!"),
	email: string().email("Invalid email!").required("Email is required!"),
	password: string().required("Password is required!"),
	passwordConfirmation: string()
		.oneOf(
			[ref("password")],
			"Password confirmation doesn`t match the password!",
		)
		.required("Password confirmation is required!"),
	isVendor: boolean().required(),
	acceptTermsConditions: boolean().required().oneOf([true], "You must accept Term and Conditions!")
});

export type SignUpForm = InferType<typeof signUpSchema>;

export const defaultValues: SignUpForm = {
	name: "",
	email: "",
	password: "",
	passwordConfirmation: "",
	isVendor: false,
	acceptTermsConditions: false
};
