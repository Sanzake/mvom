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
import { Product } from "./Product.entity";
import { User } from "./User.entity";

@Entity()
export class Vendor {
	@PrimaryGeneratedColumn()
	id: number;

	@Column({ length: 50 })
	name: string;

	@Column({ length: 15 })
	phone: string;

	@OneToMany(
		() => Product,
		(product) => product.vendor,
	)
	products: Product[];

	@OneToOne(
		() => User,
		(user) => user.vendor,
		{ nullable: true },
	)
	@JoinColumn()
	user: User;

	@CreateDateColumn()
	createdAt: Date;

	@DeleteDateColumn()
	deletedAt: Date | null;
}
