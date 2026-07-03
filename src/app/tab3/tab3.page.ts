import { Component } from '@angular/core';
import { PeliculaDetalle, Genre } from '../interfaces/interfaces';
import { StorageService } from '../services/storage.service';
import { MoviesService } from '../services/movies.service';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: false,
})
export class Tab3Page {

  peliculas: PeliculaDetalle[] = [];
  generos: Genre[] = [];
  favoritosPorGenero: any[] = [];

  constructor(
    private storageService: StorageService,
    private moviesService: MoviesService
  ) {}

  async ionViewWillEnter() {
    this.peliculas = await this.storageService.cargarFavoritos();
    this.generos = await this.moviesService.cargarGeneros();
    this.agruparPorGenero(this.generos, this.peliculas);
  }

  agruparPorGenero(generos: Genre[], peliculas: PeliculaDetalle[]) {
    this.favoritosPorGenero = [];
    
    generos.forEach(genero => {
      const pelis = peliculas.filter(peli => {
        return peli.genres.some(g => g.id === genero.id);
      });
      
      if (pelis.length > 0) {
        this.favoritosPorGenero.push({
          genero: genero.name,
          pelis
        });
      }
    });
  }
}
