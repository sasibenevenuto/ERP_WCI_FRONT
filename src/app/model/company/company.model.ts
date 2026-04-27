import { AddressModel } from "../common/address.model";
import { PhoneNumberCompanyModel } from "./phoneNumberCompany.model";
import { CompanyConfigNfeModel } from "./companyConfigNfe.model";
import { AriaDescriber } from "@angular/cdk/a11y";

export class CompanyModel {
    companyId: string;
    companyConfigNfeModel: CompanyConfigNfeModel;
    tradingName: string;
    fantasyName: string;
    cnpj: string;
    oab:string; 
    logoBase64: string;
    addressId: Number;    
    addressNumber:string;
    addressComplement:string;
    address:AddressModel;
    phoneNumbers: PhoneNumberCompanyModel[];
}