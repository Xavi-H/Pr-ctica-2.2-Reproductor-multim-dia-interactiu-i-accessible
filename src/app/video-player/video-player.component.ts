import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-video-player',
  templateUrl: './video-player.component.html',
})
export class VideoPlayerComponent {
  video = {
    titol: 'Logros',
    descripcio: 'Mis logros de Hollow Knight',
  };

  // Referència de plantilla per poder enfocar el reproductor.
  @ViewChild('videoRef') videoRef!: ElementRef<HTMLVideoElement>;

  // Mou el focus del teclat directament al reproductor de vídeo.
  enfocarVideo() {
    this.videoRef.nativeElement.focus();
  }
}
