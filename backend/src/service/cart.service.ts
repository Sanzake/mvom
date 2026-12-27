import type { Cart } from "@shared/types/cart/cart.type";
import { AppError } from "../config/appError.config";
import cartItemRepository from "../repository/cartItem.repository";
import productRepository from "../repository/product.repository";
import userService from "./user.service";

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

const changeQuantity = async (userId: number, cartItemId: number, newQuantity: number) => {
	const user = await userService.getUserById(userId);
	if (!user) throw new AppError("ERROR! User not found!", 404);
	
	const cart = user.customer?.cart;
	if (!cart) throw new AppError("ERROR! Cart not found!", 404);

	const cartItems = cart.cartItems
	console.log(cartItemId);
	console.log(typeof(cartItemId));
	
	
	const targetItem = cartItems.find((cartItem) => cartItem.id === cartItemId)
	console.log(typeof(cartItems[0].id));
	console.log(targetItem);

	if (!targetItem) throw new AppError("ERROR! Target item not found!", 404);

	if (newQuantity <= 0) {
		return await cartItemRepository.softRemove(targetItem)
	} 

	targetItem.quantity = Number(newQuantity)
	return cartItemRepository.save(targetItem)
}

export default { getCart, addItem, changeQuantity };
