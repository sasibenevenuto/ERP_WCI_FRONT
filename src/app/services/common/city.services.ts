import { HttpClient } from "@angular/common/http";
import { Inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { BaseReturnApiModel } from "../../model/general/baseReturnApiModel.model";
import { environment } from "../../../environments/environment";

@Injectable()
export class CityService {   
    url = `${environment.urlApi}`;
    tokenIntranet = `${environment.tokenIntranet}`

     constructor(
        @Inject(HttpClient) private http: HttpClient
    ) { }

    getAll(pageSkip: number = 0, defaultFilter: string = ""): Observable<BaseReturnApiModel> {
        if (defaultFilter != "")
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/Cities/GetListCitiesPaginationInclude?PageSkip=${pageSkip}&DefaultFilter=${defaultFilter}`);
        else
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/Cities/GetListCitiesPaginationInclude?PageSkip=${pageSkip}`);
    }
    getByStateId(stateId: Number): Observable<BaseReturnApiModel> {
        return this.http.get<BaseReturnApiModel>(`${this.url}/api/Cities/GetListCitiesByStateId?StateId=${stateId}`);
      }
}