import { WciClaimModel } from "./wciClaim.model";
import { ItemMenuBaseModel } from "../general/itemMenuBase.model"

export class ItemMenuModel {
    itemMenuId: number;
    name: string;
    link: string;
    icon: string;
    type: string;
    wciClaimId: number = 0;
    wciClaim: WciClaimModel = new WciClaimModel();
}