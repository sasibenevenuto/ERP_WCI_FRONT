import { AddressModel } from "../common/address.model";
import { CustomerAddressModel } from "./customer.address.model";
import { PhoneNumberCustomerModel } from "./phoneNumberCustomer.model";

export class CustomerModel {
    customerId: number;
    companyId: string;
    tradingName: string;
    fantasyName: string;
    dateConception: Date;
    cpfcnpj: string;
    stateRegistration: string;
    municipalityRegistration: string;
    observation:string;
    legalPerson: boolean;
    addresses: CustomerAddressModel[];
    phoneNumbers: PhoneNumberCustomerModel[];
    address: CustomerAddressModel = new CustomerAddressModel;
}