import {
	Column,
	CreateDateColumn,
	DeleteDateColumn,
	Entity,
	JoinColumn,
	ManyToOne,
	PrimaryGeneratedColumn,
} from "typeorm";
import { Customer } from "./Customer.entity";

@Entity()
export class Address {
	@PrimaryGeneratedColumn({ primaryKeyConstraintName: "address_pkey" })
	id: number;

	@ManyToOne(
		() => Customer,
		(customer) => customer.addresses,
	)
	@JoinColumn({ foreignKeyConstraintName: "address_fkey" })
	owner: Customer;

	@Column({ length: 50 })
	country: string;

	@Column({ length: 50 })
	city: string;

	@Column({ length: 50 })
	street: string;

	@Column({ length: 50 })
	building: string;

	@CreateDateColumn()
	createdAt: Date

	@DeleteDateColumn()
	deletedAt: Date | null
}
