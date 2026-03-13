import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {FutbolJordiMunoz} from './futbol-jordi-munoz/futbol-jordi-munoz';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FutbolJordiMunoz],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ExJordiMunoz');
}
