import cors from "cors";
import express from "express";
import { AppDataSource } from "./data-source";
import { errorHandler } from "./middlewares/errorHandler.middleware";
import addressRouter from "./routes/address.route";
import authRouter from "./routes/auth.route";
import cartRouter from "./routes/cart.route";
import categoryRouter from "./routes/category.route";
import customerRouter from "./routes/customer.route";
import orderRouter from "./routes/order.router";
import productRouter from "./routes/product.route";
import tagRouter from "./routes/tag.route";
import userRouter from "./routes/user.route";
import vendorRouter from "./routes/vendor.route";

const app = express();
const port = 8765;

const main = async () => {
	await AppDataSource.initialize();

	app.use(cors({}));

	app.use(express.json());

	app.use("/product", productRouter);
	app.use("/category", categoryRouter);
	app.use("/tag", tagRouter);
	app.use("/customer", customerRouter);
	app.use("/auth", authRouter);
	app.use("/cart", cartRouter);
	app.use("/order", orderRouter);
	app.use("/user", userRouter);
	app.use("/address", addressRouter);
	app.use("/vendor", vendorRouter);

	app.use(errorHandler);
	app.listen(port, () => console.log("Server listening on 8765..."));
};

main();
