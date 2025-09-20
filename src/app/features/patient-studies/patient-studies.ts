import { Component, OnInit } from '@angular/core';
import { List } from './components/list';
import { NgbDatepickerModule, NgbDateStruct, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { PatientStudy, studies, studyStatus } from '../../shared';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-patient-studies',
  imports: [ReactiveFormsModule, List, NgbDropdownModule, NgbDatepickerModule],
  templateUrl: './patient-studies.html',
  styleUrl: './patient-studies.css',
})
export class PatientStudies implements OnInit {
  public data: PatientStudy[] = studies;

  public patienStatus: string[] = [
    studyStatus.IN_TRANSCRIPTION,
    studyStatus.IN_VALIDATION,
    studyStatus.IN_ATTENTION,
    studyStatus.IN_RESULT_DELIVERY,
    studyStatus.DELIVERED,
  ];

  ngOnInit(): void {}
  public data$!: Observable<PatientStudy[]> | [];

  public filter = new FormControl('', { nonNullable: true });

  public selectedDate = new FormControl('', { nonNullable: true });
  public selectedStatus = new FormControl('Todos', { nonNullable: true });

  public filterByDate(event: NgbDateStruct) {
    const formattedDate = `${event.year}-${event.month}-${event.day}`;
    this.data = this.data.filter((item) => item.fechaCita === formattedDate);
  }

  public filterByState(status: any) {
    this.data = this.data.filter((item) => item.estadoExamenNombre === status.target.value);
  }

  public cleanForm() {
    this.selectedDate.reset();
    this.selectedStatus.reset();
  }
}
