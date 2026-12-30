import { Component } from '@angular/core';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
})
export class GalleryComponent {
  imatges = [
    { nom: 'panteon', alt: 'Imatge del panteon de HK' },
    { nom: 'hornet', alt: 'Hornet' },
    { nom: 'cityTears', alt: 'Vista de la Ciutat de les Llàgrimes sota la pluja' },
    { nom: 'iniciJoc', alt: 'Imatge del inici del joc' },
    { nom: 'absime2', alt: 'Imatge de labisme' },
    { nom: 'abisme', alt: 'Entrada fosca de l\'Abisme' },
  ];
}
