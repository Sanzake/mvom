import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import type { UpdateUserReqBody } from "../../../../../shared/types/user/UpdateUser";
import { getUserQueryKey } from "./useGetUser.query";

const updateUserLink = "http://localhost:8765/user";

const updateUser = async (data: UpdateUserReqBody) => {
	const response = await axios.patch(
		updateUserLink,
		{
			newName: data.newName,
			newEmail: data.newEmail,
		},
		{
			headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
		},
	);
	return response.status;
};

export const useUpdateUserMutation = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: updateUser,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: getUserQueryKey() });
		},
	});
};
