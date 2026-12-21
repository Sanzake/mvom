import {
	Column,
	CreateDateColumn,
	DeleteDateColumn,
	Entity,
	ManyToOne,
	PrimaryGeneratedColumn,
} from "typeorm";
import { Customer } from "./Customer.entity";
import { Product } from "./Product.entity";

@Entity()
export class Review {
	@PrimaryGeneratedColumn({ primaryKeyConstraintName: "review_pkey" })
	id: number;

	@Column({ length: 150 })
	content: string;

	@ManyToOne(
		() => Customer,
		(customer) => customer.reviews,
	)
	author: Customer;

	@ManyToOne(
		() => Product,
		(product) => product.reviews,
	)
	product: Product;

	@CreateDateColumn()
	createdAt: Date;

	@DeleteDateColumn()
	deletedAt: Date | null;
}
