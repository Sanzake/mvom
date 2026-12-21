import vendorRepository from "../repository/vendor.repository";

const getById = (vendorId: number) =>
	vendorRepository.findOne({ where: { id: vendorId } });

export default { getById };
