import { AddressModel } from "../common/address.model";

export class CustomerAddressModel extends AddressModel {
    customerAddressId: number;
    mainAddress: boolean;
    addressNumber: string;
    addressComplement: string;
    observation: string;
}