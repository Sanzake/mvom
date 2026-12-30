import {
	Column,
	CreateDateColumn,
	DeleteDateColumn,
	Entity,
	ManyToOne,
	PrimaryGeneratedColumn,
} from "typeorm";
import { Order } from "./Order.entity";
import { Product } from "./Product.entity";

@Entity()
export class OrderItem {
	@PrimaryGeneratedColumn({ primaryKeyConstraintName: "orderItem_pkey" })
	id: number;

	@ManyToOne(
		() => Order,
		(order) => order.orderItems,
	)
	order: Order;

	@ManyToOne(
		() => Product,
		(product) => product.orderItems,
	)
	product: Product;

	@Column({ default: 1 })
	quantity: number;

	@CreateDateColumn()
	createdAt: Date;

	@DeleteDateColumn()
	deletedAt: Date | null;
}
