import { HttpClient } from "@angular/common/http";
import { Inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ItemMenuModel } from "../../model/identity/itemMenu.model";
import { BaseReturnApiModel } from "../../model/general/baseReturnApiModel.model";
import { environment } from "../../../environments/environment";

@Injectable()
export class ItemMenuService {
    url = `${environment.urlApi}`;
    tokenIntranet = `${environment.tokenIntranet}`

     constructor(
        @Inject(HttpClient) private http: HttpClient
    ) { }

    getAll(defaultFilter: string = ""): Observable<BaseReturnApiModel> {
        if (defaultFilter != "")
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/ItemMenu/GetListItemMenuAll?defaultFilter=${defaultFilter}`);
        else
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/ItemMenu/GetListItemMenuAll`);
    }

    add(model: ItemMenuModel): Observable<any> {
        return this.http.post(`${this.url}/api/ItemMenu`, model);
    }

    update(model: ItemMenuModel): Observable<any> {
        return this.http.put(`${this.url}/api/ItemMenu`, model);
    }

    delete(itemMenuId: number): Observable<any> {
        return this.http.delete(`${this.url}/api/ItemMenu?itemMenuId=${itemMenuId}`);
    }

}