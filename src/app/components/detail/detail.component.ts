import { Component, Input, OnInit } from '@angular/core';
import { MoviesService } from '../../services/movies.service';
import { PeliculaDetalle, Cast } from '../../interfaces/interfaces';
import { ModalController } from '@ionic/angular';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.scss'],
  standalone: false
})
export class DetailComponent implements OnInit {

  @Input() id!: number;

  pelicula: PeliculaDetalle | null = null;
  actores: Cast[] = [];
  oculto = 150;
  estrellaIcon = 'star-outline';

  constructor(
    private moviesService: MoviesService,
    private modalCtrl: ModalController,
    private storageService: StorageService
  ) { }

  async ngOnInit() {
    const existe = await this.storageService.existePelicula(this.id);
    this.estrellaIcon = existe ? 'star' : 'star-outline';

    this.moviesService.getMovieDetails(this.id).subscribe(resp => {
      this.pelicula = resp;
    });

    this.moviesService.getMovieCredits(this.id).subscribe(resp => {
      this.actores = resp.cast.filter(actor => actor.profile_path !== null);
    });
  }

  regresar() {
    this.modalCtrl.dismiss();
  }

  favorito() {
    if (this.pelicula) {
      const agregado = this.storageService.guardarPelicula(this.pelicula);
      this.estrellaIcon = agregado ? 'star' : 'star-outline';
    }
  }
}
