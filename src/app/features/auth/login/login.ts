import { Component } from '@angular/core';
import { IdentificationTypes } from '../../../shared';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  identificationTypes: { label: string; value: number }[] = IdentificationTypes;
}
