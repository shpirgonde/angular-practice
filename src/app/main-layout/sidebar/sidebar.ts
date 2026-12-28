import { Component, ChangeDetectionStrategy, signal, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { navBarData } from './nav-data';

interface SideNavToggle {
  screenWidth: number,
  isExpanded: boolean
}

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './sidebar.scss',
})
export class Sidebar {

  onToggleSideNav = output<SideNavToggle>();

  isExpanded = signal(false);
  screenWidth = 0;
  navData = navBarData;


  toggleCollapse(): void {
    this.isExpanded.update((value) => !value);
    this.onToggleSideNav.emit({ isExpanded: this.isExpanded(), screenWidth: this.screenWidth })
  }

  closeSidenav(): void {
    this.isExpanded.set(false);
    this.onToggleSideNav.emit({ isExpanded: this.isExpanded(), screenWidth: this.screenWidth })
  }
}
