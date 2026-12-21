import {
	Column,
	CreateDateColumn,
	DeleteDateColumn,
	Entity,
	ManyToMany,
	PrimaryGeneratedColumn,
} from "typeorm";
import { Product } from "./Product.entity";

@Entity()
export class Tag {
	@PrimaryGeneratedColumn({ primaryKeyConstraintName: "tag_pkey" })
	id: number;

	@Column({ length: 50 })
	name: string;

	@ManyToMany(() => Product)
	products: Product[];

	@CreateDateColumn()
	createdAt: Date;

	@DeleteDateColumn()
	deletedAt: Date | null;
}
