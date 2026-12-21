import { Ajv, type JSONSchemaType } from "ajv";
import type { NextFunction, Request, Response } from "express";
import { AppError } from "../config/appError.config";

const ajv = new Ajv({
	allErrors: true,
	verbose: true,
});

export const validate = <T>(schema: JSONSchemaType<T>) => {
	const validateFunction = ajv.compile(schema);

	return (req: Request, _res: Response, next: NextFunction) => {
		const isValid = validateFunction(req.body);

		if (!isValid) {
			const errorDetails = validateFunction.errors?.map((err) => `${err.instancePath} - ${err.message}`);

			throw new AppError(`Validation failed: ${errorDetails}`, 400);
		}

		next();
	};
};
