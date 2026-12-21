import {
	Column,
	CreateDateColumn,
	DeleteDateColumn,
	Entity,
	JoinTable,
	ManyToMany,
	ManyToOne,
	PrimaryGeneratedColumn,
} from "typeorm";
import { OrderStatus } from "../../../shared/enum/orderStatus.enum";
import { Customer } from "./Customer.entity";
import { Product } from "./Product.entity";

@Entity()
export class Order {
	@PrimaryGeneratedColumn({ primaryKeyConstraintName: "order_pkey" })
	id: number;

	@ManyToOne(
		() => Customer,
		(customer) => customer.orders,
	)
	customer: Customer;

	@Column({ type: "enum", enum: OrderStatus, default: OrderStatus.Shipped })
	status: OrderStatus = OrderStatus.Shipped;

	@ManyToMany(() => Product)
	@JoinTable()
	products: Product[];

	@CreateDateColumn()
	createdAt: Date;

	@DeleteDateColumn()
	deletedAt: Date | null;
}
