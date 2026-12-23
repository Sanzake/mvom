import { create } from "zustand";

type UserType = {
	isVendor: boolean;
	setIsVendor: (newValue: boolean) => void;
	getIsVendor: () => boolean;
};

export const useUserStore = create<UserType>((set, get) => ({
	isVendor: false,
	setIsVendor: (newValue: boolean) => set(() => ({ isVendor: newValue })),
	getIsVendor: () => get().isVendor,
}));
