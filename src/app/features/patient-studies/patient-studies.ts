import { Component } from '@angular/core';
import { List } from './components/list';
import { NgbDatepickerModule, NgbDateStruct, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-patient-studies',
  imports: [FormsModule, List, NgbDropdownModule, NgbDatepickerModule],
  templateUrl: './patient-studies.html',
  styleUrl: './patient-studies.css',
})
export class PatientStudies {
  public selectedDate: NgbDateStruct | undefined;
}
