import { HttpClient } from "@angular/common/http";
import { Inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { CustomerAddressModel } from "../../model/customer/customer.address.model";
import { CustomerModel } from "../../model/customer/customer.model";
import { PhoneNumberCustomerModel } from "../../model/customer/phoneNumberCustomer.model";
import { BaseReturnApiModel } from "../../model/general/baseReturnApiModel.model";
import { environment } from "../../../environments/environment";

@Injectable()
export class CustomerService {

    url = `${environment.urlApi}`;
    tokenIntranet = `${environment.tokenIntranet}`

     constructor(
        @Inject(HttpClient) private http: HttpClient
    ) { }

    getAll(pageSkip: number = 0, defaultFilter: string = ""): Observable<BaseReturnApiModel> {
        if (defaultFilter != "")
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/Customers/GetListCustomersAll?PageSkip=${pageSkip}&DefaultFilter=${defaultFilter}`);
        else
            return this.http.get<BaseReturnApiModel>(`${this.url}/api/Customers/GetListCustomersAll?PageSkip=${pageSkip}`);
    }

    getAllPhonesCustomer(customerId: number): Observable<BaseReturnApiModel> {
        return this.http.get<BaseReturnApiModel>(`${this.url}/api/Customers/GetAllPhonesCustomer?CustomerId=${customerId}`);
    }

    getAllCustomerAddress(customerId: number): Observable<BaseReturnApiModel> {
        return this.http.get<BaseReturnApiModel>(`${this.url}/api/Customers/GetAllCustomerAddress?CustomerId=${customerId}`);
    }

    getOne(CustomerId: any): Observable<BaseReturnApiModel> {
        return this.http.get<BaseReturnApiModel>(`${this.url}/api/Customers/GetCustomerById?CustomerId=${CustomerId}`);
    }

    add(model: CustomerModel): Observable<any> {
        return this.http.post(`${this.url}/api/Customers`, model);
    }

    addPhone(model: PhoneNumberCustomerModel, customerId: number): Observable<any> {
        return this.http.post(`${this.url}/api/Customers/AddCustomerPhones/${customerId}`, model);
    }

    deletePhone(model: any, customerId: number): Observable<any> {
        return this.http.delete(`${this.url}/api/Customers/DeleteCustomerPhones/${customerId}`, model);
    }

    update(model: CustomerModel): Observable<any> {
        return this.http.put(`${this.url}/api/Customers`, model);
    }

    updateObservation(model: any): Observable<any> {
        return this.http.put(`${this.url}/api/Customers/UpdateObservationPhones`, model);
    }

    delete(customerId: any): Observable<any> {
        return this.http.delete(`${this.url}/api/Customers?CustomerId=${customerId}`);
    }

    addAddress(model: CustomerAddressModel, customerId: number): Observable<any> {
        return this.http.post(`${this.url}/api/Customers/AddCustomerAddress/${customerId}`, model);
    }

    updateAddress(model: CustomerAddressModel): Observable<any> {
        return this.http.put(`${this.url}/api/Customers/UpdateCustomerAddress`, model);
    }

    updateMainAddressTrue(customerAddressId: number): Observable<any> {
        return this.http.put(`${this.url}/api/Customers/UpdateCustomerMainAddressTrue/${customerAddressId}`, null);
    }

    updateMainAddressFalse(customerId: number): Observable<any> {
        return this.http.put(`${this.url}/api/Customers/UpdateCustomerMainAddressFalse/${customerId}`, null);
    }

    deleteAddress(customerAddressId: number): Observable<any> {
        return this.http.delete(`${this.url}/api/Customers/DeleteCustomerAddress/${customerAddressId}`);
    }

    updateAge(dateConception: Date): number {
        var age = 0;
        if (dateConception) {
            var ano_atual = new Date();
            var ajuste = 0;

            if (dateConception.getMonth() >= ano_atual.getMonth() && dateConception.getDay() > ano_atual.getDay()) {
                ajuste = -1;
            }

            age = ano_atual.getFullYear() - dateConception.getFullYear() + ajuste
        }

        return age;
    }
}