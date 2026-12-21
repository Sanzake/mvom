import {
	Column,
	CreateDateColumn,
	DeleteDateColumn,
	Entity,
	OneToMany,
	PrimaryGeneratedColumn,
} from "typeorm";
import { Address } from "./Address.entity";
import { Order } from "./Order.entity";
import { Review } from "./Review.entity";

@Entity()
export class Customer {
	@PrimaryGeneratedColumn({primaryKeyConstraintName: "customer_pkey"})
	id: number;

	@Column({ length: 50 })
	name: string;

	@Column({ length: 15 })
	phone: string;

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

    @OneToMany(() => Review, (review) => review.author)
    reviews: Review[]


	@CreateDateColumn()
	createdAt: Date

	@DeleteDateColumn()
	deletedAt: Date | null
}

