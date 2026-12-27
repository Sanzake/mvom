import {
	Column,
	CreateDateColumn,
	DeleteDateColumn,
	Entity,
	ManyToOne,
	OneToMany,
	PrimaryGeneratedColumn,
} from "typeorm";
import { OrderStatus } from "../../../shared/enum/orderStatus.enum";
import { Customer } from "./Customer.entity";
import { OrderItem } from "./OrderItem.entity";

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
	status: OrderStatus;

	@OneToMany(
		() => OrderItem,
		(orderItem) => orderItem.order,
		{ cascade: true },
	)
	orderItems: OrderItem[];

	@CreateDateColumn()
	createdAt: Date;

	@DeleteDateColumn()
	deletedAt: Date | null;
}
