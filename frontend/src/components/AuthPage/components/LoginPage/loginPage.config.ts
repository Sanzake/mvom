import { boolean, type InferType, object, string } from "yup";

export const defaultValues = {
	email: "",
	password: "",
    rememberMe: false
};

export const loginSchema = object({
	email: string().email("Invalid email!").required("Email is required!"),
	password: string().required("Password is required!"),
    rememberMe: boolean().required()
});

export type LoginForm = InferType<typeof loginSchema>
