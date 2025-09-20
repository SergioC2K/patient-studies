import { Component } from '@angular/core';
import { List } from './components/list';

@Component({
  selector: 'app-patient-studies',
  imports: [List],
  templateUrl: './patient-studies.html',
  styleUrl: './patient-studies.css',
})
export class PatientStudies {}
