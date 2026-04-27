import { Injectable } from "@angular/core";
import { CanActivate, Router } from "@angular/router";
import { UserService } from "./user/user.service";

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(
        private router: Router,
        private userService: UserService) { }

    canActivate(): boolean {
        let email = localStorage.getItem('email')?.toString() ?? "";
        if (!email) {
            this.router.navigate(['/login']);
            return false;
        }

        this.userService.validTokenAuthentication().subscribe(result => {
            var token = localStorage.getItem('mpManagerToken');
            if (token === "") {
                this.router.navigate(['/login']);
                return false;
            }
            return true;
        }, (err) => {
            this.router.navigate(['/login']);
            return false;
        });
        return true;
    }
}