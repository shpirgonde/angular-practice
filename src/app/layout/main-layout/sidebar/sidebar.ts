import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { navBarData } from './nav-data';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive,FaIconComponent],
  templateUrl: './sidebar.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  collapsed: boolean = false;
  navData = navBarData;
}
