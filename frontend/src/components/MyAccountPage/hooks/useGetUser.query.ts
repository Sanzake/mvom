import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { User } from "../../../../../shared/types/user/user.type";

const userLink = "http://localhost:8765/user";

const GET_USER_QUERY_KEY = "getUserQueryKey";

export const getUserQueryKey = () => [GET_USER_QUERY_KEY];

const getUser = async () =>
	(
		await axios.get(userLink, {
			headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
		})
	).data.user;

export const useGetUserQuery = (enabled = true) =>
	useQuery<User>({
		queryKey: getUserQueryKey(),
		queryFn: getUser,
		enabled,
	});
