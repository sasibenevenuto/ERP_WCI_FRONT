export class ProductStockModel {
    productStockId: number;
    productId: number;
    productQuantity: number;
    acquisitionValue: number;
    acquisitionDate: Date;
    salesMargin: number;
    saleValue: number;
    description: string;
    observation: string;
    blockedStock: boolean;
}