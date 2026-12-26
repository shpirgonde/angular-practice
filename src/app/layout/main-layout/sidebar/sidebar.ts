import { Component, ChangeDetectionStrategy, signal, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { navBarData } from './nav-data';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

interface SideNavToggle {
  screenWidth: number,
  isExpanded: boolean
}

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, FaIconComponent],
  templateUrl: './sidebar.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './sidebar.scss',
})
export class Sidebar {

  onToggleSideNav = output<SideNavToggle>();

  isExpanded = signal(false);
  screenWidth = 0;
  navData = navBarData;
  faXmark = faXmark;

  toggleCollapse(): void {
    this.isExpanded.update((value) => !value);
    this.onToggleSideNav.emit({ isExpanded: this.isExpanded(), screenWidth: this.screenWidth })
  }

  closeSidenav(): void {
    this.isExpanded.set(false);
    this.onToggleSideNav.emit({ isExpanded: this.isExpanded(), screenWidth: this.screenWidth })
  }
}
