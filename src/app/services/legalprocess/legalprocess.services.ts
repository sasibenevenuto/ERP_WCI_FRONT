import { HttpClient } from "@angular/common/http";
import { Inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { LegalProcessModel } from "../../model/legalprocess/legalprocess.model";
import { BaseReturnApiModel } from "../../model/general/baseReturnApiModel.model";
import { environment } from "../../../environments/environment";

@Injectable()
export class LegalProcessService {
    
    url = `${environment.urlApi}`;
    tokenIntranet = `${environment.tokenIntranet}`

     constructor(
        @Inject(HttpClient) private http: HttpClient
    ) { }

    getAll(pageSkip: number = 0, defaultFilter: string = ""): Observable<BaseReturnApiModel> {
        if (defaultFilter != "")
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/LegalProcess/GetListLegalProcessPagination?PageSkip=${pageSkip}&DefaultFilter=${defaultFilter}`);
        else
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/LegalProcess/GetListLegalProcessPagination?PageSkip=${pageSkip}`);
    }    

    getBranchLawAll(): Observable<BaseReturnApiModel> {
        return this.http.get<BaseReturnApiModel>(`${this.url}/api/LegalProcess/GetListBranchLawAll`);
    }

    getById(legalProcessId: Number): Observable<BaseReturnApiModel> {
        return this.http.get<BaseReturnApiModel>(`${this.url}/api/LegalProcess/GetLegalProcessById?legalProcessId=${legalProcessId}`);
    }

    add(model: LegalProcessModel): Observable<any> {
        return this.http.post(`${this.url}/api/LegalProcess`, model);
    }

    update(model: LegalProcessModel): Observable<any> {
        return this.http.put(`${this.url}/api/LegalProcess`, model);
    }

    delete(legalProcessId: any): Observable<any> {
        return this.http.delete(`${this.url}/api/LegalProcess?legalProcessId=${legalProcessId}`);
    }
}