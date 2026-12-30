import { Component, ElementRef, ViewChild, computed, signal } from '@angular/core';

interface PistaAudio {
  titol: string;
  descripcio: string;
  src: string;
}

@Component({
  selector: 'app-audio-player',
  templateUrl: './audio-player.component.html',
})
export class AudioPlayerComponent {
  @ViewChild('reproductor') reproductor!: ElementRef<HTMLAudioElement>;

  // Les tres pistes són exemples. Es poden substituir pels fitxers definitius.
  pistes: PistaAudio[] = [
    {
      titol: 'Pantalla inicial',
      descripcio: 'Pista daudio de la pantalla inicial.',
      src: '/audio/audioHK2.mp3',
    },
    {
      titol: 'Ambient de Hallownest',
      descripcio: 'Una melodia tranquil·la per explorar el regne.',
      src: '/audio/ambient-hallownest.mp3',
    },
    {
      titol: 'Audio DLC',
      descripcio: 'Audio de la sala del dlc dels panteons.',
      src: '/audio/audioHK3.mp3',
    },
  ];

  indexPista = signal(0);
  reproduint = signal(false);
  carregant = signal(false);
  errorCarrega = signal(false);
  reproduirEnCarregar = signal(false);

  pistaActual = computed(() => this.pistes[this.indexPista()]);

  reproduir() {
    this.errorCarrega.set(false);
    this.reproductor.nativeElement.play().catch(() => {
      this.reproduint.set(false);
      this.errorCarrega.set(true);
    });
  }

  pausar() {
    this.reproductor.nativeElement.pause();
  }

  anterior() {
    const nouIndex = this.indexPista() === 0
      ? this.pistes.length - 1
      : this.indexPista() - 1;

    this.canviarPista(nouIndex);
  }

  seguent() {
    const nouIndex = (this.indexPista() + 1) % this.pistes.length;
    this.canviarPista(nouIndex);
  }

  seleccionarPista(index: number) {
    if (index !== this.indexPista()) {
      this.canviarPista(index);
    }
  }

  private canviarPista(index: number) {
    this.indexPista.set(index);
    this.reproduint.set(false);
    this.errorCarrega.set(false);
    this.carregant.set(true);
    this.reproduirEnCarregar.set(true);

    // load() aplica la nova font; loadeddata iniciarà la reproducció.
    this.reproductor.nativeElement.load();
  }

  quanCarregaDades() {
    this.carregant.set(false);

    if (this.reproduirEnCarregar()) {
      this.reproduirEnCarregar.set(false);
      this.reproduir();
    }
  }

  quanComenca() {
    this.reproduint.set(true);
    this.errorCarrega.set(false);
  }

  quanPausa() {
    this.reproduint.set(false);
  }

  quanAcaba() {
    // En acabar una pista, passa automàticament a la següent.
    this.seguent();
  }

  quanHiHaError() {
    this.carregant.set(false);
    this.reproduirEnCarregar.set(false);
    this.reproduint.set(false);
    this.errorCarrega.set(true);
  }
}
