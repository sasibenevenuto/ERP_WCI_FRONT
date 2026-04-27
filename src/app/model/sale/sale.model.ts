import { CustomerModel } from "../customer/customer.model";
import { EStatusSale } from "../general/enums";
import { SaleProductsModel } from "./sale-products.model";

export class SaleModel {
    saleId: number;
    companyId: string;
    customerId: number;
    customer: CustomerModel;
    discount: number;
    valueTotal: number;
    amountItems: number;
    statusSale: EStatusSale;
    dateBudget:Date;
    dateSaleCompleted:Date;
    dateCanceled:Date;
    customerAddressId: number;
    saleProducts: SaleProductsModel[] = [];
}