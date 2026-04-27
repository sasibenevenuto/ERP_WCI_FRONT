import { HttpClient } from "@angular/common/http";
import { Inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ProductTypeModel } from "../../model/product/productType.model";
import { BaseReturnApiModel } from "../../model/general/baseReturnApiModel.model";
import { environment } from "../../../environments/environment";

@Injectable()
export class ProductTypeService {
    
    url = `${environment.urlApi}`;
    tokenIntranet = `${environment.tokenIntranet}`

    constructor(
        @Inject(HttpClient) private http: HttpClient
    ) { }

    getAll(pageSkip: number = 0, defaultFilter: string = ""): Observable<BaseReturnApiModel> {
        if (defaultFilter != "")
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/ProductTypes/GetListProductType?PageSkip=${pageSkip}&DefaultFilter=${defaultFilter}`);
        else
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/ProductTypes/GetListProductType?PageSkip=${pageSkip}`);
    } 
    add(model: ProductTypeModel): Observable<any> {
        return this.http.post(`${this.url}/api/ProductTypes`, model);
    }
    update(model: ProductTypeModel): Observable<any> {
        return this.http.put(`${this.url}/api/ProductTypes`, model);
    }
    getById(productTypeId: Number): Observable<BaseReturnApiModel> {
        return this.http.get<BaseReturnApiModel>(`${this.url}/api/ProductTypes/GetProductTypeById?productTypeId=${productTypeId}`);
    }
    delete(productTypeId: any): Observable<any> {
        return this.http.delete(`${this.url}/api/ProductTypes?productTypeId=${productTypeId}`);
    }
}