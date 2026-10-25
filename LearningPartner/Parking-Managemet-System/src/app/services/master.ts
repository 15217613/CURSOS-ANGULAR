import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ResponseModel } from '../model/user.model';
import { Observable } from 'rxjs';
import { UserService } from './user';

@Injectable({
  providedIn: 'root',
})
export class MasterService {

  userSrv = inject(UserService);
  apiUrl = 'https://api.freeprojectapi.com/api/SmartParking/';

  constructor(private http: HttpClient) { }

  getSitesByClientId(): Observable<ResponseModel> {
    const clientId = this.userSrv.loggedUserData.extraId;
    return this.http.get<ResponseModel>(this.apiUrl + "GetSitesByClientId?id=" + clientId);
  }

  getBuildingsBySiteId(siteId: number): Observable<ResponseModel> {
    return this.http.get<ResponseModel>(this.apiUrl + "GetBuildingBySiteId?id=" + siteId);
  }

  getFloorsByBuildingId(buildingId: number): Observable<ResponseModel> {
    return this.http.get<ResponseModel>(this.apiUrl + "GetFloorsByBuildingId?id=" + buildingId);
  }
}
