import { Component } from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Component({
  selector: 'app-futbol-jordi-munoz',
  imports: [],
  templateUrl: './futbol-jordi-munoz.html',
  styleUrl: './futbol-jordi-munoz.css',
})
export class FutbolJordiMunoz {
  constructor(private http: HttpClient) {

    this.http.get<any>("http://localhost:3000/jordiMunoz/jugadors").subscribe((jugador) => {
      console.log(jugador)
    })
    this.http.post<any>("http://localhost:3000/jordiMunoz/mvp", {jugador: 'MBAPPE'}).subscribe()
  }
}
