import { Column, CreateDateColumn, DeleteDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Cart } from "./Cart.entity";
import { Product } from "./Product.entity";

@Entity()
export class CartItem {
	@PrimaryGeneratedColumn({ primaryKeyConstraintName: "cartItem_pkey" })
	id: number;

	@ManyToOne(
		() => Cart,
		(cart) => cart.cartItems,
		{ onDelete: "CASCADE" }
	)
	cart: Cart;

	@ManyToOne(() => Product, { onDelete: "CASCADE" })
	product: Product;

	@Column({ default: 1 })
	quantity: number;

	@CreateDateColumn()
	createdAt: Date;

	@DeleteDateColumn()
	deletedAt: Date | null;
}
