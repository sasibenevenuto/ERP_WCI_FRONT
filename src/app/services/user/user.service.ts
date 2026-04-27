import { HttpClient } from "@angular/common/http";
import { Inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { LoginModel } from "../../model/user/login.model";
import { NewUserModel } from "../../model/user/new-user.model";
import { BaseReturnApiModel } from "../../model/general/baseReturnApiModel.model";
import { environment } from "../../../environments/environment";

@Injectable()
export class UserService {
    
    url = `${environment.urlApi}`;
    tokenIntranet = `${environment.tokenIntranet}`

     constructor(
        @Inject(HttpClient) private http: HttpClient
    ) { }

    authenticate(loginModel: LoginModel): Observable<any> {
        const hashSenha = this.tokenIntranet;
        return this.http.post<any>(`${this.url}/api/Users/Authenticate`, loginModel);
    }

    logout(email: string): Observable<any> {
        return this.http.get(`${this.url}/api/Users/Logout?email=${email}`);
    }

    tokenUser(loginModel: LoginModel): Observable<any> {
        loginModel.tokenUser = this.tokenIntranet;
        return this.http.post(`${this.url}/api/Users/AuthenticateTokenUser`, loginModel);
    }

    getAll(pageSkip: number = 0, defaultFilter: string = ""): Observable<BaseReturnApiModel> {
        if (defaultFilter != "")
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/Users/GetListUsersPaginationInclude?PageSkip=${pageSkip}&DefaultFilter=${defaultFilter}`);
        else
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/Users/GetListUsersPaginationInclude?PageSkip=${pageSkip}`);
    }

    getCompanyActived(email: string): Observable<any> {
        return this.http.get(`${this.url}/api/Users/GetUserLoginCompanyActived?email=${email}`);
    }

    createNewUser(model: NewUserModel): Observable<BaseReturnApiModel> {
        return this.http.post<BaseReturnApiModel>(`${this.url}/api/Users/createNewUser`, model);
    }

    validTokenAuthentication(): Observable<any> {
        return this.http.get(`${this.url}/api/Users/ValidTokenAuthentication`);
    }

    add(model: any): Observable<any> {
        return this.http.post(`${this.url}/api/Users/AddUser`, model);
    }

    update(model: any): Observable<any> {
        return this.http.put(`${this.url}/api/Users/UpdateUser`, model);
    }

    updatePassword(model: any): Observable<any> {
        return this.http.put(`${this.url}/api/Users/UpdatePassword`, model);
    }

    delete(id: string): Observable<any> {
       return this.http.delete(`${this.url}/api/Users/?UserId=${id}`);
    }
}