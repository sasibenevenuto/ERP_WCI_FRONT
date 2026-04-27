import { HttpClient } from "@angular/common/http";
import { Inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ProductStockModel } from "../../model/product/productStock.model";
import { BaseReturnApiModel } from "../../model/general/baseReturnApiModel.model";
import { environment } from "../../../environments/environment";

@Injectable()
export class ProductStockService {
    url = `${environment.urlApi}`;
    tokenIntranet = `${environment.tokenIntranet}`

     constructor(
        @Inject(HttpClient) private http: HttpClient
    ) { }

    getAll(pageSkip: number = 0, defaultFilter: string = ""): Observable<BaseReturnApiModel> {
        if (defaultFilter != "")
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/ProductStock/GetListProductStock?PageSkip=${pageSkip}&DefaultFilter=${defaultFilter}`);
        else
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/ProductStock/GetListProductStock?PageSkip=${pageSkip}`);
    }
    getById(productStockId: Number): Observable<BaseReturnApiModel> {
        return this.http.get<BaseReturnApiModel>(`${this.url}/api/ProductStock/GetProductStockById?productStockId=${productStockId}`);
    }
    getByProductId(pageSkip: number = 0, defaultFilter: string = "", productId: Number): Observable<BaseReturnApiModel> {
        if (defaultFilter != "")
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/ProductStock/GetListProductStockByProductId?ProductId=${productId}&PageSkip=${pageSkip}&DefaultFilter=${defaultFilter}`);
        else
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/ProductStock/GetListProductStockByProductId?ProductId=${productId}&PageSkip=${pageSkip}`);
    }
    add(model: ProductStockModel): Observable<any> {
        return this.http.post(`${this.url}/api/ProductStock`, model);
    }
    update(model: ProductStockModel): Observable<any> {
        return this.http.put(`${this.url}/api/ProductStock`, model);
    }
    delete(productStockId: any): Observable<any> {
        return this.http.delete(`${this.url}/api/ProductStock?productStockId=${productStockId}`);
    }
    calcSaleValue(acquisitionValue: Number, margin: Number): Observable<any> {
        return this.http.get(`${this.url}/api/ProductStock/CalcSaleValue/${acquisitionValue}/${margin}`);
    }
    calcMarginValue(acquisitionValue: Number, saleValue: Number): Observable<any> {
        return this.http.get(`${this.url}/api/ProductStock/CalcMarginValue/${acquisitionValue}/${saleValue}`);
    }
}