import type { InsertResult } from "typeorm";
import type { Log } from "../entities/Log.entity";
import logRepository from "../repository/log.repository";

const insertLog = (log: Log): Promise<InsertResult> =>
	logRepository.insert({
		content: log.content
	});

export default { insertLog };
