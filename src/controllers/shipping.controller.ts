import { Request, Response } from "express";
import { ShippingService } from "../services/shipping/ShippingService.js";

const shippingService = new ShippingService();

export class ShippingController {
    public getShippingCost = (req: Request, res: Response) => {
        try {
            const { provider, weight } = req.body;
            if (!provider || !weight) {
                return res.status(400).json({ error: 'Provider and weight are required'});
            }

            const cost = shippingService.calculateShippingCost(provider, weight);

            return res.json({
                provider,
                weight,
                cost
            });
        } catch (error: any) {
            return res.status(400).json({ error: error.message });
        }
    }
}