import { Component, ElementRef, ViewChild, signal } from '@angular/core';

@Component({
  selector: 'app-video-player-personalitzat',
  templateUrl: './video-player-personalitzat.component.html',
})
export class VideoPlayerPersonalitzatComponent {
  @ViewChild('videoPlayer') videoPlayer!: ElementRef<HTMLVideoElement>;

  tempsActual = signal(0);
  durada = signal(0);
  volum = signal(1);
  reproduint = signal(false);
  silenciat = signal(false);
  velocitat = signal(1);
  subtitolsActius = signal(false);
  errorCarrega = signal(false);

  // Moments informatius que apareixen segons el temps del vídeo.
  moments = [
    { temps: 10, titol: 'Informació 1', text: 'El video es duna part del joc que es diu coliseu.' },
    { temps: 30, titol: 'Informació 2', text: 'Hi ha tres nivells de dificultat, i cada nivell et dona recompenses diferents.' },
    { temps: 50, titol: 'Informació 3', text: 'Es molt satisfactori de superar.' }
  ];

  momentActual = signal<{ temps: number; titol: string; text: string } | null>(null);

  // Capítols de mostra: es poden canviar els temps i els noms més endavant.
  capitols = [
    { nom: 'Inici', temps: 0 },
    { nom: 'Atac especial', temps: 28 },
    { nom: 'Enemics voladors', temps: 50 },
    { nom: 'Atac especial 2', temps: 381 },
    { nom: 'Final', temps: 560 }
  ];

  preguntaMostrada = signal(false);
  respostaCorrecta = signal(false);
  resposta = signal('');
  missatgeResposta = signal('');
  tempsPregunta = 1;
  opcionsPregunta = [
    { valor: 'a', text: 'No' },
    { valor: 'b', text: 'Sí' }
  ];

  async reproduir() {
    try {
      await this.videoPlayer.nativeElement.play();
      this.reproduint.set(true);
      this.errorCarrega.set(false);
    } catch {
      this.errorCarrega.set(true);
    }
  }

  pausar() {
    this.videoPlayer.nativeElement.pause();
    this.reproduint.set(false);
  }

  reiniciar() {
    const video = this.videoPlayer.nativeElement;
    video.currentTime = 0;
    this.tempsActual.set(0);
    this.reproduir();
  }

  carregarDurada(video: HTMLVideoElement) {
    if (Number.isFinite(video.duration)) {
      this.durada.set(video.duration);
    }
  }

  actualitzarTemps(video: HTMLVideoElement) {
    this.tempsActual.set(video.currentTime);

    // Mostra el missatge del moment informatiu més recent, si n'hi ha.
    const moment = this.moments.find(item => video.currentTime >= item.temps && video.currentTime < item.temps + 8);
    this.momentActual.set(moment ?? null);

    // Atura el vídeo una sola vegada fins que l'usuari respongui correctament.
    if (video.currentTime >= this.tempsPregunta && !this.preguntaMostrada() && !this.respostaCorrecta()) {
      this.preguntaMostrada.set(true);
      video.pause();
      this.reproduint.set(false);
    }
  }

  anarACapitol(temps: number) {
    this.videoPlayer.nativeElement.currentTime = temps;
    this.tempsActual.set(temps);
    const moment = this.moments.find(item => temps >= item.temps && temps < item.temps + 8);
    this.momentActual.set(moment ?? null);
  }

  seleccionarResposta(valor: string) {
    this.resposta.set(valor);
    if (valor === 'b') {
      this.respostaCorrecta.set(true);
      this.missatgeResposta.set('Resposta correcta. Ja pots continuar el vídeo.');
    } else {
      this.missatgeResposta.set('Resposta incorrecta. Torna-ho a provar.');
    }
  }

  continuarDespresPregunta() {
    if (this.respostaCorrecta()) {
      this.preguntaMostrada.set(false);
      this.reproduir();
    }
  }

  canviarTemps(valor: string) {
    this.videoPlayer.nativeElement.currentTime = Number(valor);
    this.tempsActual.set(Number(valor));
  }

  canviarVolum(valor: string) {
    const nouVolum = Number(valor);
    this.volum.set(nouVolum);
    this.videoPlayer.nativeElement.volume = nouVolum;
    this.videoPlayer.nativeElement.muted = nouVolum === 0;
    this.silenciat.set(nouVolum === 0);
  }

  alternarSilenci() {
    const video = this.videoPlayer.nativeElement;
    video.muted = !video.muted;
    this.silenciat.set(video.muted);
  }

  canviarVelocitat(valor: string) {
    const novaVelocitat = Number(valor);
    this.videoPlayer.nativeElement.playbackRate = novaVelocitat;
    this.velocitat.set(novaVelocitat);
  }

  alternarSubtitols() {
    const video = this.videoPlayer.nativeElement;
    const activar = !this.subtitolsActius();
    for (let i = 0; i < video.textTracks.length; i++) {
      video.textTracks[i].mode = activar ? 'showing' : 'hidden';
    }
    this.subtitolsActius.set(activar);
  }

  percentatgeVolum(): number {
    return Math.round(this.volum() * 100);
  }

  formatarTemps(segons: number): string {
    if (!Number.isFinite(segons)) return '00:00';
    const minuts = Math.floor(segons / 60);
    const segonsRestants = Math.floor(segons % 60);
    return `${String(minuts).padStart(2, '0')}:${String(segonsRestants).padStart(2, '0')}`;
  }

  enPausa() {
    this.reproduint.set(false);
  }

  enFinalitzar() {
    this.reproduint.set(false);
  }

  enError() {
    this.errorCarrega.set(true);
    this.reproduint.set(false);
  }
}
