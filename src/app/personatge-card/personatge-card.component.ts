import { Component, input, output } from '@angular/core';

export interface Personatge {
  nom: string;
  descripcio: string;
  img: string;
}

@Component({
  selector: 'app-personatge-card',
  templateUrl: './personatge-card.component.html',
})
export class PersonatgeCardComponent {
  // Rep les dades del personatge des del component pare.
  personatge = input.required<Personatge>();

  // Avisa el pare quan l'usuari selecciona aquest personatge.
  seleccionat = output<Personatge>();

  seleccionar() {
    this.seleccionat.emit(this.personatge());
  }
}
