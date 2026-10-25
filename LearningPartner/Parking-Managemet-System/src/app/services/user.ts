import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { UserInterface, UserModel } from '../model/user.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  loggedUserData!: UserInterface;

  constructor(private http: HttpClient) {
    const loggedData = localStorage.getItem("parkUser");

    if (loggedData) {
      this.loggedUserData = JSON.parse(loggedData);
    }
  }

  loginUser(obj: UserModel): Observable<UserInterface> {
    return this.http.post<UserInterface>('https://api.freeprojectapi.com/api/SmartParking/login', obj);
  }
}
