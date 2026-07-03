import { Component } from '@angular/core';
import { MoviesService } from '../services/movies.service';
import { Pelicula } from '../interfaces/interfaces';
import { ModalController } from '@ionic/angular';
import { DetailComponent } from '../components/detail/detail.component';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page {

  buscarTexto = '';
  ideas: string[] = ['Spiderman', 'Avengers', 'El Señor de los Anillos', 'Batman', 'Interstellar', 'Gladiador'];
  peliculas: Pelicula[] = [];
  buscando = false;

  constructor(
    private moviesService: MoviesService,
    private modalCtrl: ModalController
  ) {}

  buscar(event: any) {
    const valor: string = event.detail.value;

    if (valor.trim().length === 0) {
      this.peliculas = [];
      this.buscando = false;
      return;
    }

    this.buscando = true;
    this.moviesService.searchMovies(valor).subscribe(resp => {
      this.peliculas = resp.results;
      this.buscando = false;
    });
  }

  buscarSugerencia(idea: string) {
    this.buscarTexto = idea;
    this.buscando = true;
    this.moviesService.searchMovies(idea).subscribe(resp => {
      this.peliculas = resp.results;
      this.buscando = false;
    });
  }

  async verDetalle(id: number) {
    const modal = await this.modalCtrl.create({
      component: DetailComponent,
      componentProps: {
        id
      }
    });

    await modal.present();
  }
}
