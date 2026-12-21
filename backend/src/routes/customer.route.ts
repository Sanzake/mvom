import { Router } from "express";
import addressRouter from "./address.route";
import orderRouter from "./order.router";

const customerRouter = Router();

customerRouter.use("/:customerId/order", orderRouter);
customerRouter.use("/:customerId/address", addressRouter);


export default customerRouter;
