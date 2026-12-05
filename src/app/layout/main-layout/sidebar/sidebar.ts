import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { navBarData } from './nav-data';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, FaIconComponent],
  templateUrl: './sidebar.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  collapsed = signal(false);
  navData = navBarData;
  faXmark = faXmark;

  toggleCollapse(): void {
    this.collapsed.update((value) => !value);
  }

  closeSidenav(): void {
    this.collapsed.set(false);
  }
}
