import type { NextFunction, Request, Response } from "express";
import { AppError } from "../config/appError.config";
import { verifyToken } from "../utils/token.util";

export const validateVendor = () => {
	return (req: Request, _res: Response, next: NextFunction) => {
		const token = req.headers.authorization;
		if (!token) throw new AppError("Authorization header required", 401);
	
		const { isVendor } = verifyToken(token.slice(7));
		if (!isVendor) throw new AppError("You are not vendor!", 404);
		next();
	};
};