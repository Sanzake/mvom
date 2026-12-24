import {
	CreateDateColumn,
	DeleteDateColumn,
	Entity,
	JoinTable,
	ManyToMany,
	OneToOne,
	PrimaryGeneratedColumn,
} from "typeorm";
import { Customer } from "./Customer.entity";
import { Product } from "./Product.entity";

@Entity()
export class Cart {
	@PrimaryGeneratedColumn({ primaryKeyConstraintName: "cart_pkey" })
	id: number;

	@OneToOne(
		() => Customer,
		(customer) => customer.cart,
	)
	customer: Customer;

	@ManyToMany(() => Product)
	@JoinTable()
	products: Product[];

	@CreateDateColumn()
	createdAt: Date;

	@DeleteDateColumn()
	deletedAt: Date | null;
}
