import { Router } from 'express';
import { ShippingController } from '../../../controllers/shipping.controller.js';

const router = Router();
const controller = new ShippingController();

router.post('/calculate', controller.getShippingCost);

export default router;