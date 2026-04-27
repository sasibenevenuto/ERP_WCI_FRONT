import { CustomerModel } from "../customer/customer.model";
import { NatureCauseModel } from "./nature-cause.model";

export class LegalProcessModel {
    legalProcessId: number;
    referenceName:string;
    companyId: string;
    customers: CustomerModel[];
    opposings: CustomerModel[];
    natureCauseId:number;
    natureCause: NatureCauseModel;
}