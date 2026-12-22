import type { NextFunction, Request, Response } from "express";

export const validateVendor = () => {
	return (req: Request, res: Response, next: NextFunction) => {
		if (!req.body?.isVendor) {
			return res.status(401).send("You are not vendor!");
		}
		next();
	};
};