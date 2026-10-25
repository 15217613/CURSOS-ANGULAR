import { Component, inject } from '@angular/core';
import { UserInterface, UserModel } from '../../model/user.model';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginObj: UserModel = new UserModel();
  userSrv = inject(UserService);
  router = inject(Router);

  onLogin() {
    this.userSrv.loginUser(this.loginObj).subscribe((res: UserInterface) => {
      localStorage.setItem("parkUser", JSON.stringify(res));
      this.userSrv.loggedUserData = res;
      this.router.navigateByUrl("/dashboard");
    }, error => {
      alert("User Not Found");
    })
  }
}
