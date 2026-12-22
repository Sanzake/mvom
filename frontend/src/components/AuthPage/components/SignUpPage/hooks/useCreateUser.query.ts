import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import type { CreateUserReqBody } from "../../../../../../../shared/types/user/AuthUser.type";

const registerLink = "http://localhost:8765/auth?mode=signup";

const createUser = async (data: CreateUserReqBody) => {
	const response = await axios.post(registerLink, {
		user: {
			name: data.name,
			email: data.email,
			password: data.password,
			role: data.role,
		},
	});
	return response.status;
};

export const useCreateUser = () => {
	return useMutation({ mutationFn: createUser });
};
