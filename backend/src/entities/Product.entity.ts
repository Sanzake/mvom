import {
	Check,
	Column,
	CreateDateColumn,
	DeleteDateColumn,
	Entity,
	Index,
	JoinTable,
	ManyToMany,
	ManyToOne,
	OneToMany,
	PrimaryGeneratedColumn,
} from "typeorm";
import { ProductCategory } from "../../../shared/enum/productCategory.enum";
import { Cart } from "./Cart.entity";
import { Order } from "./Order.entity";
import { Review } from "./Review.entity";
import { Tag } from "./Tag.entity";
import { Vendor } from "./Vendor.entity";

@Entity()
@Check('"price" > 0')
@Check('"amount" >= 0')
@Index(["name", "price", "amount"])
export class Product {
	@PrimaryGeneratedColumn({ primaryKeyConstraintName: "product_pkey" })
	id: number;

	@Column({ length: 50 })
	name: string;

	@ManyToOne(
		() => Vendor,
		(vendor) => vendor.products,
	)
	vendor: Vendor;

	@Column()
	price: number;

	@Column()
	amount: number;

	@Column({ type: "enum", enum: ProductCategory })
	category: ProductCategory;

	@ManyToMany(() => Tag)
	@JoinTable()
	tags: Tag[];

	@OneToMany(
		() => Review,
		(review) => review.product,
	)
	reviews: Review[];

	@ManyToMany(() => Order)
	orders: Order[];

	@OneToMany(
		() => Cart,
		(cart) => cart.products,
	)
	carts: Cart[];

	@CreateDateColumn()
	createdAt: Date;

	@DeleteDateColumn()
	deletedAt: Date | null;
}
