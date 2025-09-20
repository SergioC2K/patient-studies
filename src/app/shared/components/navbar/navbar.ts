import { Component, inject, OnInit } from '@angular/core';
import { NgbDropdownModule, NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from '../../../core/services';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [NgbNavModule, NgbDropdownModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private authService = inject(AuthService);
  private router = inject(Router);

  public username: string = 'Hector';
  public isAutenticated: boolean = true;

  constructor() {
    this.router.events.subscribe((value: any) => {
      if (value.url === '/login') {
        this.isAutenticated = false;
      } else {
        this.isAutenticated = true;
      }
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
    this.isAutenticated = false;
  }

  editProfile() {
    this.router.navigate(['/profile']);
  }
}
