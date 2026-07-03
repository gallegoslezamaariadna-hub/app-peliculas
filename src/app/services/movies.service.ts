import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { RespuestaMDB, PeliculaDetalle, RespuestaCredits, Genre } from '../interfaces/interfaces';

@Injectable({
  providedIn: 'root'
})
export class MoviesService {

  private popularesPage = 0;
  generos: Genre[] = [];

  constructor(private http: HttpClient) { }

  private ejecutarQuery<T>(query: string) {
    const url = environment.baseUrl + query;
    const connector = url.includes('?') ? '&' : '?';
    const finalUrl = `${url}${connector}api_key=${environment.apiKey}&language=es&include_image_language=es`;
    return this.http.get<T>(finalUrl);
  }

  getFeature() {
    const hoy = new Date();
    const ultimoDia = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).getDate();
    const mes = hoy.getMonth() + 1;
    let mesString = mes < 10 ? '0' + mes : mes;
    
    const inicio = `${hoy.getFullYear()}-${mesString}-01`;
    const fin = `${hoy.getFullYear()}-${mesString}-${ultimoDia}`;

    return this.ejecutarQuery<RespuestaMDB>(`/discover/movie?primary_release_date.gte=${inicio}&primary_release_date.lte=${fin}`);
  }

  getPopulares() {
    this.popularesPage++;
    return this.ejecutarQuery<RespuestaMDB>(`/discover/movie?sort_by=popularity.desc&page=${this.popularesPage}`);
  }

  getMovieDetails(id: string | number) {
    return this.ejecutarQuery<PeliculaDetalle>(`/movie/${id}`);
  }

  getMovieCredits(id: string | number) {
    return this.ejecutarQuery<RespuestaCredits>(`/movie/${id}/credits`);
  }

  searchMovies(query: string) {
    return this.ejecutarQuery<RespuestaMDB>(`/search/movie?query=${encodeURIComponent(query)}`);
  }

  cargarGeneros(): Promise<Genre[]> {
    return new Promise(resolve => {
      this.ejecutarQuery<{ genres: Genre[] }>(`/genre/movie/list`).subscribe(resp => {
        this.generos = resp.genres;
        resolve(this.generos);
      });
    });
  }
}
