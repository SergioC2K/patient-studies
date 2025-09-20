import { Component } from '@angular/core';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap';
import { PatientStudy, studies, studyStatus } from '../../../../shared';

@Component({
  selector: 'app-list',
  imports: [NgbPagination],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  public page: number = 1;
  public tableHeaders: string[] = [
    'ID',
    'Fecha Cita',
    'Nombre',
    'Modalidad Examen',
    'Estado',
    'Acciones',
  ];
  public data: PatientStudy[] = studies;

  public createPDf() {}

  public showStatus(status: string): string {
    switch (status) {
      case studyStatus.DELIVERED:
        return 'delivered';
      case studyStatus.IN_ATTENTION:
        return 'in-attention ';
      case studyStatus.IN_RESULT_DELIVERY:
        return 'in-result-delivery';
      case studyStatus.IN_TRANSCRIPTION:
        return 'in-transcription';
      case studyStatus.IN_VALIDATION:
        return 'in-validation';
      default:
        return '';
    }
  }
}
