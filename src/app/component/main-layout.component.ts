
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { VersionFooterComponent } from './version-footer.component';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserService } from '../service/user.service';

@Component({
  selector: 'tdodj-main-layout',
  standalone: true,
  imports: [VersionFooterComponent, RouterModule, CommonModule],
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MainLayoutComponent {
  constructor(public userService: UserService) {}
}
