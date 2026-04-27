import { HttpClient } from "@angular/common/http";
import { Inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { WciClaimModel } from "../../model/identity/wciClaim.model";
import { BaseReturnApiModel } from "../../model/general/baseReturnApiModel.model";
import { environment } from "../../../environments/environment";

@Injectable()
export class WciClaimService {
    url = `${environment.urlApi}`;
    tokenIntranet = `${environment.tokenIntranet}`

     constructor(
        @Inject(HttpClient) private http: HttpClient
    ) { }

    getAll(defaultFilter: string = ""): Observable<BaseReturnApiModel> {
        if (defaultFilter != "")
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/Claim/GetListWciClaimAll?DefaultFilter=${defaultFilter}`);
        else
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/Claim/GetListWciClaimAll`);
    }

    getOne(wciClaimId: number): Observable<BaseReturnApiModel> {
        return this.http.get<BaseReturnApiModel>(`${this.url}/api/Claim/GetWciClaimById?WciClaimId=${wciClaimId}`);
    }

    add(model: WciClaimModel): Observable<any> {
        return this.http.post(`${this.url}/api/Claim`, model);
    }

    update(model: WciClaimModel): Observable<any> {
        return this.http.put(`${this.url}/api/Claim`, model);
    }

    delete(wciClaimId: number): Observable<any> {
        return this.http.delete(`${this.url}/api/Claim?wciClaimId=${wciClaimId}`);
    }
}