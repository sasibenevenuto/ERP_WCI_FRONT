import { HttpClient } from "@angular/common/http";
import { Inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { BaseReturnApiModel } from "../../model/general/baseReturnApiModel.model";
import { environment } from "../../../environments/environment";

@Injectable()
export class SaleProductService {
    
    url = `${environment.urlApi}`;
    tokenIntranet = `${environment.tokenIntranet}`

     constructor(
        @Inject(HttpClient) private http: HttpClient
    ) { }  

    getAllSaleProducts(pageSkip: number = 0, defaultFilter: string = ""): Observable<BaseReturnApiModel> {
        if (defaultFilter != "")
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/SaleProducts/GetListSaleProductsPagination?PageSkip=${pageSkip}&DefaultFilter=${defaultFilter}`);
        else
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/SaleProducts/GetListSaleProductsPagination?PageSkip=${pageSkip}`);
    }

    // getAllSaleProducts(pageSkip: number = 0, defaultFilter: string = ""): Observable<BaseReturnApiModel> {
    //     if (defaultFilter != "")
    //         return this.http.get<BaseReturnApiModel>(`${this.url}/api/Sale/GetListSaleProductsPagination?PageSkip=${pageSkip}&DefaultFilter=${defaultFilter}`);
    //     else
    //         return this.http.get<BaseReturnApiModel>(`${this.url}/api/Sale/GetListSaleProductsPagination?PageSkip=${pageSkip}`);
    // }

    // add(model: SaleModel): Observable<any> {
    //     return this.http.post(`${this.url}/api/Sale`, model);
    // }
    // update(model: SaleModel): Observable<any> {
    //     return this.http.put(`${this.url}/api/Sale`, model);
    // }
    // getById(saleId: Number): Observable<BaseReturnApiModel> {
    //     return this.http.get<BaseReturnApiModel>(`${this.url}/api/Sale/GetSaleById?saleId=${saleId}`);
    // }
    // delete(saleId: any): Observable<any> {
    //     return this.http.delete(`${this.url}/api/Sale?productTypeId=${saleId}`);
    // }
}