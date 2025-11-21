import { ShippingStrategy } from "./ShippingStrategy.interface.js";

export class UPSStrategy implements ShippingStrategy {
    calculate(weight: number): number {
        return weight * 1.75;
    }
}