import {
	Column,
	CreateDateColumn,
	DeleteDateColumn,
	Entity,
	OneToOne,
	PrimaryGeneratedColumn,
} from "typeorm";
import { Customer } from "./Customer.entity";
import { Vendor } from "./Vendor.entity";

@Entity()
export class User {
	@PrimaryGeneratedColumn()
	id: number;

	@Column({ length: 50 })
	name: string;

	@Column({ length: 50 })
	email: string;

	@Column()
	passwordHash: string;

	@Column()
	role: string;

	@OneToOne(
		() => Customer,
		(customer) => customer.user,
	)
	customer: Customer | null;

	@OneToOne(
		() => Vendor,
		(vendor) => vendor.user,
	)
	vendor: Vendor | null;

	@CreateDateColumn()
	createdAt: Date;

	@DeleteDateColumn()
	deletedAt: Date | null;
}
