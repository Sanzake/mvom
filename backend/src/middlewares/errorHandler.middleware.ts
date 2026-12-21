import type { NextFunction, Request, Response } from "express";
import type { AppErrorResBody } from "../../../shared/types/error/appErrorResBody.type";
import type { AppError } from "../config/appError.config";

export const errorHandler = (
	err: AppError,
	_req: Request,
	res: Response<AppErrorResBody>,
	_next: NextFunction,
) => {
	const statusCode = err.statusCode || 500;

	res.status(statusCode).send(err.message);
};
