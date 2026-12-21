import { AppDataSource } from "../data-source";
import { Tag } from "../entities/Tag.entity";

const tagRepository = AppDataSource.getRepository(Tag);

export default tagRepository;
