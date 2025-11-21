export interface ShippingStrategy {
    calculate(weight: number): number;
}