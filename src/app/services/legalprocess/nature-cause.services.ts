import { HttpClient } from "@angular/common/http";
import { Inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { NatureCauseModel } from "../../model/legalprocess/nature-cause.model";
import { BaseReturnApiModel } from "../../model/general/baseReturnApiModel.model";
import { environment } from "../../../environments/environment";

@Injectable()
export class NatureCauseService {

    url = `${environment.urlApi}`;
    tokenIntranet = `${environment.tokenIntranet}`

     constructor(
        @Inject(HttpClient) private http: HttpClient
    ) { }

    getAll(): Observable<BaseReturnApiModel> {
        return this.http.get<BaseReturnApiModel>(`${this.url}/api/NatureCause/GetListNatureCauseAll`);
    }
    
    getById(natureCauseId: Number): Observable<BaseReturnApiModel> {
        return this.http.get<BaseReturnApiModel>(`${this.url}/api/NatureCause/GetNatureCauseById?productId=${natureCauseId}`);
    }

    add(model: NatureCauseModel): Observable<any> {
        return this.http.post(`${this.url}/api/NatureCause`, model);
    }

    update(model: NatureCauseModel): Observable<any> {
        return this.http.put(`${this.url}/api/NatureCause`, model);
    }

    delete(natureCauseId: any): Observable<any> {
        return this.http.delete(`${this.url}/api/NatureCause?natureCause=${natureCauseId}`);
    }
}