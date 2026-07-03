import { Pipe, PipeTransform } from '@angular/core';
import { environment } from '../../environments/environment';

const URL = environment.imgPath;

@Pipe({
  name: 'imagen',
  standalone: true
})
export class ImagenPipe implements PipeTransform {

  transform(img: string | undefined | null, size: string = 'w500'): string {
    if (!img) {
      return 'https://placehold.co/500x750?text=No+Image';
    }
    return `${URL}/${size}${img}`;
  }

}
