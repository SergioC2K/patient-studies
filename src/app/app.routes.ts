import { Routes } from '@angular/router';
import { Login, PatientStudies, Profile } from './features';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // Rutas con componentes standalone
  {
    path: 'home',
    component: PatientStudies,
    title: 'Inicio',
  }, // Rutas con componentes standalone
  {
    path: 'login',
    component: Login,
    title: 'Login',
  },
  {
    path: 'profile',
    component: Profile,
    title: 'Perfil',
  },
];
