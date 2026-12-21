import type { NextFunction, Request, Response } from "express";

export const validateVendor = () => {
	return (req: Request, res: Response, next: NextFunction) => {
		if (!req.body?.isVendor) {
			return res.status(401).send("You are not vendor!");
		}
		next();
	};
};

//  note:
// 1. use "send" instead of "json" to send a message
// 2. fix types in routes
// 3. learn about typeorm functions such as "Any" etc... and do the challenge fetch
// 2.1 combine types
// 4. VALIDATIONS
