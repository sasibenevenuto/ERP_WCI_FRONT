import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { UserService } from "./user/user.service";
import { Observable } from "rxjs";
import { ItemMenuModel } from "../model/identity/itemMenu.model";

@Injectable()
export class GeneralService {

    constructor() { }

    validatePermission(name: string,nameType: string, value: string): boolean {
        var data = localStorage.getItem("itemsMenu")?.toString() ?? "";

        if (data === "" || data.length === 0)
            return false;

        var itemsMenu: ItemMenuModel[] = JSON.parse(data);

        var permission = itemsMenu.filter(i => i.name === name && i.wciClaim.nameType === nameType && i.wciClaim.value === value);

        if (permission.length === 0)
            return false

        return true;
    }
}