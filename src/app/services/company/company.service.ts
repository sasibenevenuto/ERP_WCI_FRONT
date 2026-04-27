import { HttpClient } from "@angular/common/http";
import { Inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { PhoneNumberCompanyModel } from "../../model/company/phoneNumberCompany.model";
import { BaseReturnApiModel } from "../../model/general/baseReturnApiModel.model";
import { environment } from "../../../environments/environment";
import { CompanyModel } from "../../model/company/company.model";

@Injectable()
export class CompanyService {
    url = `${environment.urlApi}`;
    tokenIntranet = `${environment.tokenIntranet}`

     constructor(
        @Inject(HttpClient) private http: HttpClient
    ) { }

    getAll(): Observable<BaseReturnApiModel> {
        return this.http.get<BaseReturnApiModel>(`${this.url}/api/Companies/GetListCompaniesAll`);
    }

    getAllPhoneCompanies(companyId: string): Observable<BaseReturnApiModel> {
        return this.http.get<BaseReturnApiModel>(`${this.url}/api/Companies/GetAllPhoneCompanies?CompanyId=${companyId}`);
    }

    getOne(companyId: any): Observable<BaseReturnApiModel> {
        return this.http.get<BaseReturnApiModel>(`${this.url}/api/Companies/GetCompanyById?CompanyId=${companyId}`);
    }

    add(model: CompanyModel): Observable<any> {
        return this.http.post(`${this.url}/api/Companies`, model);
    }

    addPhone(model: PhoneNumberCompanyModel, companyId: string): Observable<any> {
        return this.http.post(`${this.url}/api/Companies/AddCompanyPhones/${companyId}`, model);
    }

    updateObservation(model: any): Observable<any> {
        return this.http.put(`${this.url}/api/Companies/UpdateObservationPhones`, model);

    }

    deletePhone(model: any, companyId: string): Observable<any> {
        return this.http.put(`${this.url}/api/Companies/DeleteCompanyPhones/${companyId}`, model);
    }

    update(model: CompanyModel): Observable<any> {
        return this.http.put(`${this.url}/api/Companies`, model);
    }

    delete(companyId: any): Observable<any> {
        return this.http.delete(`${this.url}/api/Companies?CompanyId=${companyId}`);
    }
}