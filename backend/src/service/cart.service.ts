import type { Cart } from "@shared/types/cart/cart.type";
import { AppError } from "../config/appError.config";
import productRepository from "../repository/product.repository";
import userService from "./user.service";
import cartItemRepository from "../repository/cartItem.repository";

const getCart = async (userId: string): Promise<Cart> => {
	const user = await userService.getUserById(Number(userId));

	if (!user) throw new AppError("ERROR! User not found!", 404);

	const cart = user.customer?.cart;

	if (!cart) throw new AppError("ERROR! Cart not found!", 404);
	return cart;
};

const addItem = async (userId: string, productId: string, quantity = 1) => {
	const user = await userService.getUserById(Number(userId));
	if (!user) throw new AppError("ERROR! User not found!", 404);

	const product = await productRepository.findOneBy({ id: Number(productId) });
	if (!product) {
		throw new AppError("Product not found", 404);
	}

	const cart = user.customer?.cart;
	if (!cart) throw new AppError("ERROR! Cart not found!", 404);

	const existingItem = cart.cartItems.find(
		(item) => item.product.id === Number(productId),
	);

	if (existingItem) {
		existingItem.quantity += quantity;
		await cartItemRepository.save(existingItem);
	} else {
		const newItem = cartItemRepository.create({
			cart,
			product,
			quantity,
		});
		await cartItemRepository.save(newItem);
	}

	return getCart(userId);
};

export default { getCart, addItem };
