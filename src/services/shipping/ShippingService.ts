import { ShippingStrategy } from "../../strategies/shipping/ShippingStrategy.interface.js";
import { FedexStrategy } from "../../strategies/shipping/FedexStrategy.js";
import { UPSStrategy } from "../../strategies/shipping/UPSStrategy.js";

export class ShippingService {
    private strategies: Record<string, ShippingStrategy> = {
        'fedex': new FedexStrategy(),
        'ups': new UPSStrategy(),
    };

    public calculateShippingCost(provider: string, weight: number): number {
        const strategy = this.strategies[provider.toLowerCase()];

        if (!strategy) {
            throw new Error(`Shipping provider '${provider}' is not supported.`);
        }

        return strategy.calculate(weight);
    }
}