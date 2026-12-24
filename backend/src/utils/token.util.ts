import type { TokenPayload } from "@shared/types/user/AuthUser.type";
import jwt from "jsonwebtoken";
import { AppError } from "../config/appError.config";

const JWTSecret = "abcd";

export const generateToken = (payload: TokenPayload): string => {
	return jwt.sign(payload, JWTSecret);
};

export const verifyToken = (token: string): TokenPayload => {
	try {
		const payload = jwt.verify(token, JWTSecret) as TokenPayload;
		return payload;
	} catch {
		throw new AppError("Unauthorized", 401);
	}
};
