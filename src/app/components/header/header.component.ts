import { Component, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { NgIf, NgFor, NgClass } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [MatIconModule, MatButtonModule, RouterLink, NgIf, NgFor, NgClass],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  isMenuOpen = signal(false);

  menuItems = [
    { label: 'SHOP', icon: 'shopping_cart' },
    { label: 'ABOUT US', icon: 'info' },
    { label: 'SERVICES', icon: 'build' },
    { label: 'MAP APPLICATION', icon: 'map' },
    { label: 'CONTACT', icon: 'contact_mail' },
  ];

  toggleMenu() {
    this.isMenuOpen.update((v) => !v);
  }
}
