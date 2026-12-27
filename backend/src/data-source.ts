import "reflect-metadata";
import { DataSource } from "typeorm";
import { Address } from "./entities/Address.entity";
import { Cart } from "./entities/Cart.entity";
import { CartItem } from "./entities/CartItem.entity";
import { Coupon } from "./entities/Coupon.entity";
import { Customer } from "./entities/Customer.entity";
import { Log } from "./entities/Log.entity";
import { Order } from "./entities/Order.entity";
import { OrderItem } from "./entities/OrderItem.entity";
import { Product } from "./entities/Product.entity";
import { Review } from "./entities/Review.entity";
import { Tag } from "./entities/Tag.entity";
import { User } from "./entities/User.entity";
import { Vendor } from "./entities/Vendor.entity";

export const AppDataSource = new DataSource({
	type: "postgres",
	host: "localhost",
	port: 5432,
	username: "postgres",
	password: "",
	database: "Multi‑Vendor Online Marketplace",
	schema: "mvom_v1",
	synchronize: true,
	logging: false,
	entities: [
		Customer,
		Product,
		Vendor,
		Order,
		Review,
		Log,
		Coupon,
		Address,
		Tag,
		User,
		Cart,
		CartItem,
		OrderItem,
	],
	migrations: [],
	subscribers: [],
});
