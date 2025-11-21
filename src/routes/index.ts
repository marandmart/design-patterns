import { Router } from "express";
import shippingRoutes from "./v1/shipping/shipping.routes.js";

const router = Router();

router.use("/shipping", shippingRoutes);

export default router;