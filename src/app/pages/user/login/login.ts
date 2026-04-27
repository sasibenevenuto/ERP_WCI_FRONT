import { Component, Inject } from '@angular/core';
import { LoginModel } from '../../../model/user/login.model';
import { ItemMenuModel } from '../../../model/identity/itemMenu.model';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MyErrorStateMatcher } from '../../../model/general/myErrorStateMatcher.model';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserService } from '@app/services/user/user.service';
import { ItemMenuService } from '@app/services/identity/itemMenu.services';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [MatCardModule,MatInputModule , MatProgressBarModule, MatFormFieldModule, ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  isLoadingResults: boolean = false;
  loginModel: LoginModel = new LoginModel();
  itemsMenu: ItemMenuModel[] = [];

  userNameControl = new FormControl('', [Validators.required]);
  passwordControl = new FormControl('', [Validators.required]);

  loginForm: FormGroup = new FormGroup({
    userNameControl: this.userNameControl,
    passwordControl: this.passwordControl,
  });

  matcher = new MyErrorStateMatcher();

  constructor(
    @Inject(MatSnackBar) public snackBar: MatSnackBar,
    @Inject(UserService) private userService: UserService,
    @Inject(ItemMenuService) private itemMenuService: ItemMenuService,
    private formBuilder: FormBuilder,
    private router: Router) {
    if (localStorage.getItem('mpManagerToken'))
      this.router.navigate(['/home']);
  }

  ngOnInit(): void {
  }

  onSubmit() {
    this.loginModel.userName = this.userNameControl.value || '';
    this.loginModel.password = this.passwordControl.value || '';

    this.userService.tokenUser(this.loginModel).subscribe((resultToken) => {
      this.loginModel.tokenUser = resultToken.returnValue.token;
      this.userService.authenticate(this.loginModel).subscribe((result) => {

        localStorage.setItem("email", this.loginModel.userName);
        localStorage.setItem("nomeUsuario", result.returnValue.name);
        localStorage.setItem('mpManagerToken', result.returnValue.token);

        if (result.returnValue.companyActived != null)
          localStorage.setItem('companyActived', result.returnValue.companyActived);
        else
          localStorage.setItem('companyActived', "");

        this.itemMenuService.getAll().subscribe(resultmenu => {
          this.itemsMenu = resultmenu.listData;
          localStorage.setItem("itemsMenu", JSON.stringify(this.itemsMenu));

          this.router.navigate(['/home']);
        },
          (err) => {
             console.log(err);
            this.errorCustom(err," - Sem acesso a menus!");
            return;
          });
      },
        (err) => {
           console.log(err);
          this.errorCustom(err," - Problemas na autenticação do usuário!");
          return;
        });
    },
      (err) => {
         console.log(err);
        this.errorCustom(err," - Erro ao criar token do usuário!");
        return;
      });
  }

  errorCustom(err: any, message: String) {
    this.isLoadingResults = false;
   
    if (err.error && err.status != 500) {
      this.snackBar.open(err.status + ": " + err.error.returnMessage, 'Ocultar', {
        duration: 5000,
      });
    }
    else if(err.status != 500) {
      this.snackBar.open(err.status + ": " + " Erro ao processar requisição" + message, 'Ocultar', {
        duration: 5000,
      });
    }
    else{
      this.snackBar.open("500 - Erro ao processar requisição" + err.message, 'Ocultar', {
        duration: 5000,
      });
    }
  }

  getItemMenu() {
    let items = localStorage.getItem('itemsMenu');
    if (items) {
      // this.itemMenuService.getAll().subscribe(result => {
      //   this.itemsMenu = result.listData;

      // })
    } else {
      this.itemMenuService.getAll().subscribe(result => {
        this.itemsMenu = result.listData;
        localStorage.setItem("itemsMenu", JSON.stringify(this.itemsMenu));
      },
        (err) => {
          this.errorCustom(err, " - Sem acesso a menus!");
          return;
        });
    }
  }

  resetPassword() {

  }
}
