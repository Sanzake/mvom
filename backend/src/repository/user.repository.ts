import { AppDataSource } from "../data-source";
import { User } from "../entities/User.entity";

const userRepository = AppDataSource.getRepository(User);

export default userRepository;
