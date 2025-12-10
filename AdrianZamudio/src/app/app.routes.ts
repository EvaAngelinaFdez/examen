import { Routes } from '@angular/router';
import { Padre } from './padre/padre';
import { Hijo } from './hijo/hijo';

export const routes: Routes = [
    { path: 'examn', component: Hijo },
    // ruta por defecto cuando ponga la / que muestre detalle
    { path: '', redirectTo: 'examn', pathMatch: 'full' },
];