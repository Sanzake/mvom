import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import type { LoginUserData } from "../../../../../../../shared/types/user/LoginUser.type";

const loginLink = "http://localhost:8765/auth?mode=login"

const loginUser = async (data: LoginUserData) => {
	const response = await axios.post(loginLink, {
		user: {
			email: data.email,
			password: data.password,
		},
	});
	return response;
};

export const useLoginUser = () => {
	return useMutation({ mutationFn: loginUser });
};
