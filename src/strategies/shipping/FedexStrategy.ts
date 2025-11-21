import { ShippingStrategy } from "./ShippingStrategy.interface.js";

export class FedexStrategy implements ShippingStrategy {
    calculate(weight: number): number {
        return weight * 2.50;
    }
}