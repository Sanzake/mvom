import type { Tag } from "../../../shared/types/tag/tag.type";
import tagRepository from "../repository/tag.repository";

const getTagByName = (tagName: string): Promise<Tag | null> =>
	tagRepository.findOne({ where: { name: tagName } });

const getAll = (): Promise<Tag[]> => tagRepository.find();

const create = (tagName: string) => tagRepository.insert({ name: tagName });

export default { getTagByName, getAll, create };
