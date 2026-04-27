import { HttpClient } from "@angular/common/http";
import { Inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ProductModel } from "../../model/product/product.model";
import { ProductStockModel } from "../../model/product/productStock.model";
import { BaseReturnApiModel } from "../../model/general/baseReturnApiModel.model";
import { environment } from "../../../environments/environment";

@Injectable()
export class ProductService {
    
    url = `${environment.urlApi}`;
    tokenIntranet = `${environment.tokenIntranet}`

     constructor(
        @Inject(HttpClient) private http: HttpClient
    ) { }

    getAll(pageSkip: number = 0, defaultFilter: string = ""): Observable<BaseReturnApiModel> {
        if (defaultFilter != "")
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/Products/GetListProductPagination?PageSkip=${pageSkip}&DefaultFilter=${defaultFilter}`);
        else
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/Products/GetListProductPagination?PageSkip=${pageSkip}`);
    }    

    getById(productId: Number): Observable<BaseReturnApiModel> {
        return this.http.get<BaseReturnApiModel>(`${this.url}/api/Products/GetProductById?productId=${productId}`);
    }

    add(model: ProductModel): Observable<any> {
        return this.http.post(`${this.url}/api/Products`, model);
    }

    update(model: ProductModel): Observable<any> {
        return this.http.put(`${this.url}/api/Products`, model);
    }

    getAllProductUnit(): Observable<BaseReturnApiModel> {
        return this.http.get<BaseReturnApiModel>(`${this.url}/api/Products/GetListAllProductUnit`);
    }

    delete(productId: any): Observable<any> {
        return this.http.delete(`${this.url}/api/Products?productId=${productId}`);
    }

    deleteProductStock(productStockId: any): Observable<any> {
        return this.http.delete(`${this.url}/api/Products/DeleteProductStock?productStockId=${productStockId}`);
    }

    addProductStock(model: ProductStockModel): Observable<any> {
        return this.http.post(`${this.url}/api/Products/AddProductStock`, model);
    }
}