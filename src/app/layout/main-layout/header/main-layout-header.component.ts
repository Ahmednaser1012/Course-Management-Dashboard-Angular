import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';
import { IconComponent } from '@/shared/components/icon/icon.component';

@Component({
  selector: 'app-main-layout-header',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './main-layout-header.component.html',
  styleUrl: './main-layout-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainLayoutHeaderComponent {
  menuClick = output<void>();

  userName = signal('Ahmed Admin');
  userRole = signal('Administrator');
  avatarUrl = signal('https://ui-avatars.com/api/?name=Ahmed+Admin&background=0D8ABC&color=fff');
  isArabic = signal(false);

  toggleLang() {
    this.isArabic.update(v => !v);
  }
}
