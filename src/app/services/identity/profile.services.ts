import { HttpClient } from "@angular/common/http";
import { Inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ProfileModel } from "../../model/identity/profile.model";
import { BaseReturnApiModel } from "../../model/general/baseReturnApiModel.model";
import { environment } from "../../../environments/environment";

@Injectable()
export class ProfileService {
   
    url = `${environment.urlApi}`;
    tokenIntranet = `${environment.tokenIntranet}`

     constructor(
        @Inject(HttpClient) private http: HttpClient
    ) { }

    getAll(defaultFilter: string = ""): Observable<BaseReturnApiModel> {
        if (defaultFilter != "")
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/Profile/GetListProfileAll?defaultFilter=${defaultFilter}`);
        else
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/Profile/GetListProfileAll`);
    }

     getAllRegistration() {
      return this.http.get<BaseReturnApiModel>(`${this.url}/api/Profile/GetListProfileAllRegistration`);
    }

    getOne(profileId: number): Observable<BaseReturnApiModel> {
        return this.http.get<BaseReturnApiModel>(`${this.url}/api/Profile/GetProfileById?profileId=${profileId}`);
    }

    getListClaimsByProfileIdAsync(profileId: number): Observable<BaseReturnApiModel> {
        return this.http.get<BaseReturnApiModel>(`${this.url}/api/Profile/GetListClaimsByProfileIdAsync?profileId=${profileId}`);
    }

    add(model: ProfileModel): Observable<any> {
        return this.http.post(`${this.url}/api/Profile`, model);
    }

    saveProfileWciClaim(model: any) {
        return this.http.post(`${this.url}/api/Profile/SaveProfileWciClaim`, model);
    }

    update(model: ProfileModel): Observable<any> {
        return this.http.put(`${this.url}/api/Profile`, model);
    }

    delete(profileId: number): Observable<any> {
        return this.http.delete(`${this.url}/api/Profile?profileId=${profileId}`);
    }
}