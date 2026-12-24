import {
	CreateDateColumn,
	DeleteDateColumn,
	Entity,
	JoinColumn,
	OneToMany,
	OneToOne,
	PrimaryGeneratedColumn,
} from "typeorm";
import { CartItem } from "./CartItem.entity";
import { Customer } from "./Customer.entity";

@Entity()
export class Cart {
	@PrimaryGeneratedColumn({ primaryKeyConstraintName: "cart_pkey" })
	id: number;

	@OneToOne(
		() => Customer,
		(customer) => customer.cart,
	)
	@JoinColumn()
	customer: Customer;

	@OneToMany(
		() => CartItem,
		(item) => item.cart,
		{ cascade: true },
	)
	cartItems: CartItem[];

	@CreateDateColumn()
	createdAt: Date;

	@DeleteDateColumn()
	deletedAt: Date | null;
}
