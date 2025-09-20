import { Component, inject } from '@angular/core';
import { IdentificationTypes } from '../../../shared';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor() {
    this.authService.autenticate(false);
  }

  private router = inject(Router);
  private authService = inject(AuthService);

  public loginForm: FormGroup = new FormGroup({
    identificationType: new FormControl(''),
    identification: new FormControl(''),
    password: new FormControl(''),
  });

  onSubmit() {
    const rawValue = this.loginForm.getRawValue();
    const { identification, password } = rawValue;
    if (identification === '123' && password === '123') {
      this.authService.autenticate(true);
      this.router.navigate(['/home']);
    } else {
      alert('El usuario no existe');
    }
  }
  identificationTypes: { label: string; value: number }[] = IdentificationTypes;
}
