import { ProductStockModel } from "./productStock.model";
import { ProductTypeModel } from "./productType.model";
import { ProductUnitModel } from "./productUnit.model";

export class ProductModel {
    productId: number;
    companyId: string;
    productCode: string;
    productName: string;
    europeanArticleNumberUT: string;
    internalArticleNumberUT: string;
    exTipi: string;
    cEST: string;
    productNcm: string;
    productTypeId: number;
    productType: ProductTypeModel;
    productUnitId: number;
    productUnit: ProductUnitModel;
    productCharacteristics: string;
    observation: string;
    productStocks: ProductStockModel[];
}