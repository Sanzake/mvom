import { type InferType, object, string } from "yup";

export const userSchema = object({
	name: string().required("Name is required!"),
	email: string().email("Invalid email!").required("Email is required!"),
});

export type userForm = InferType<typeof userSchema>;
