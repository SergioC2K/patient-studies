import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private isLogged = 'IS_LOGGED';

  public autenticate(value: boolean) {
    window.localStorage.setItem(this.isLogged, JSON.stringify(value));
  }

  public isAutenticated() {
    const parsed = window.localStorage.getItem(this.isLogged);
    return JSON.parse(parsed as string);
  }

  public logout() {
    this.autenticate(false);
  }
}
