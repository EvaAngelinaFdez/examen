import { Routes } from '@angular/router';
import { Padre } from './pages/padre/padre';

export const routes: Routes = [
  { path: 'padre', component: Padre },
  // ruta por defecto
  { path: '', redirectTo: 'padre', pathMatch: 'full' },
];
