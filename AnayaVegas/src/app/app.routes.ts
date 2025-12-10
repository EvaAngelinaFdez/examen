import { Routes } from '@angular/router';
import { ListadoPersonas } from './page/listado-personas/listado-personas';

export const routes: Routes = [
    {path: 'listado-personas', component:ListadoPersonas},
    {path: '', redirectTo: 'listado-personas', pathMatch:'full'}
];
