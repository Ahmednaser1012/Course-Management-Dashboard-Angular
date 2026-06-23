import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent, SidebarItem } from '../sidebar/sidebar.component';
import { MainLayoutHeaderComponent } from './header/main-layout-header.component';

const NAV_ITEMS: SidebarItem[] = [
  { link: '/courses', title: 'الدورات التدريبية', icon: 'list' },
];

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, MainLayoutHeaderComponent],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainLayoutComponent {
  readonly sidebarList = signal<SidebarItem[]>(NAV_ITEMS);

  isMobileMenuOpen = signal(false);

  toggleMobileMenu() {
    this.isMobileMenuOpen.update((val) => !val);
  }
}
