import {
	Column,
	CreateDateColumn,
	DeleteDateColumn,
	Entity,
	JoinColumn,
	OneToMany,
	OneToOne,
	PrimaryGeneratedColumn,
} from "typeorm";
import { Address } from "./Address.entity";
import { Cart } from "./Cart.entity";
import { Order } from "./Order.entity";
import { Review } from "./Review.entity";
import { User } from "./User.entity";

@Entity()
export class Customer {
	@PrimaryGeneratedColumn({ primaryKeyConstraintName: "customer_pkey" })
	id: number;

	@Column({ length: 50 })
	name: string;

	@Column({ length: 50 })
	email: string;

	@OneToMany(
		() => Address,
		(address) => address.owner,
	)
	addresses: Address[];

	@OneToMany(
		() => Order,
		(order) => order.customer,
	)
	orders: Order[];

	@OneToMany(
		() => Review,
		(review) => review.author,
	)
	reviews: Review[];

	@OneToOne(
		() => User,
		(user) => user.customer,
		{ nullable: true },
	)
	@JoinColumn()
	user: User;

	@OneToOne(
		() => Cart,
		(cart) => cart.customer,
		{cascade: true}
	)
	cart: Cart;

	@CreateDateColumn()
	createdAt: Date;

	@DeleteDateColumn()
	deletedAt: Date | null;
}
