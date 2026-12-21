import jwt from "jsonwebtoken";

const JWTSecret = "abcd";

export const generateToken = (payload: string): string => {
	return jwt.sign(payload, JWTSecret);
};

