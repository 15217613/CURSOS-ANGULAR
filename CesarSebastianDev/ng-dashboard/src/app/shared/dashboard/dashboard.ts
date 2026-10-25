import { Component } from '@angular/core';
import { MaterialModule } from '../../ui/material-module';
import { SettingsMenu } from '../settings-menu/settings-menu';
import { RouterOutlet } from '@angular/router';
import { DrawerMenu } from '../drawer-menu/drawer-menu';

@Component({
  selector: 'app-dashboard',
  imports: [MaterialModule, SettingsMenu, RouterOutlet, DrawerMenu],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard { }
