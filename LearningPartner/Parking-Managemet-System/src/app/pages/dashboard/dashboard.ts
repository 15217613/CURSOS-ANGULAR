import { Component, inject, OnInit } from '@angular/core';
import { MasterService } from '../../services/master';
import { ResponseModel, SiteInterface } from '../../model/user.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  siteList: SiteInterface[] = [];
  buildingList: any[] = [];
  floorList: any[] = [];
  masterSrv = inject(MasterService);
  siteId: number = 0;
  buildingId: number = 0;
  floorId: number = 0;

  ngOnInit(): void {
    this.getSites();
  }

  getSites() {
    this.masterSrv.getSitesByClientId().subscribe((res: ResponseModel) => {
      this.siteList = JSON.parse(res.data);
    });
  }

  getBuilding() {
    this.masterSrv.getBuildingsBySiteId(this.siteId).subscribe((res: any) => {
      this.buildingList = JSON.parse(res.data);
    });
  }

  getFloorByBuilding() {
    this.masterSrv.getFloorsByBuildingId(this.buildingId).subscribe((res: any) => {
      this.floorList = JSON.parse(res.data);
    });
  }
}
