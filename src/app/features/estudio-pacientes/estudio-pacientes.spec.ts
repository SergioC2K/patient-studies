import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EstudioPacientes } from './estudio-pacientes';

describe('EstudioPacientes', () => {
  let component: EstudioPacientes;
  let fixture: ComponentFixture<EstudioPacientes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EstudioPacientes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EstudioPacientes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
