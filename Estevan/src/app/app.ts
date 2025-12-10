import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PadrePagina } from "./padre-pagina/padre-pagina";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PadrePagina],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Examen');
}
