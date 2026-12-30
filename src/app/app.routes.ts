import { Routes } from '@angular/router';
import { IniciComponent } from './inici/inici.component';
import { PersonatgeComponent } from './personatge/personatge.component';
import { HistoriaComponent } from './historia/historia.component';
import { GalleryComponent } from './gallery/gallery.component';
import { AudioPlayerComponent } from './audio-player/audio-player.component';
import { VideoPlayerComponent } from './video-player/video-player.component'; // Es el video sense personalització, ho he tret per aprofitar l'enllaç del header per al nou video
import { VideoPlayerPersonalitzatComponent } from './video-player-personalitzat/video-player-personalitzat.component';

export const routes: Routes = [
  { path: '', component: IniciComponent, pathMatch: 'full' },
  { path: 'personatges', component: PersonatgeComponent },
  { path: 'historia', component: HistoriaComponent },
  { path: 'galeria', component: GalleryComponent },
  { path: 'audio', component: AudioPlayerComponent },
  { path: 'video', component: VideoPlayerPersonalitzatComponent },
  { path: '**', redirectTo: '' },
];
