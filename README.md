# App de Películas

Una aplicación móvil híbrida desarrollada con **Angular** e **Ionic Framework** que permite a los usuarios buscar, explorar y guardar sus películas favoritas. La aplicación interactúa directamente con la API de **The Movie Database (TMDb)** para obtener información en tiempo real sobre estrenos, popularidad, detalles de películas, actores y más.

## Descripción General de la Aplicación

La aplicación consta de una interfaz limpia y moderna dividida en **tres secciones principales (Tabs)** y un componente detallado modular:

1. **Pestaña 1: Películas (Cartelera e Inicio)**
   - **En Cartelera**: Un carrusel dinámico interactivo (`SlideshowBackdropComponent`) que muestra los estrenos recientes del mes actual usando imágenes de fondo (backdrops).
   - **Populares**: Un carrusel doble (`SlideshowParesComponent`) que muestra las películas más populares ordenadas por su nivel de relevancia. Incluye scroll infinito para cargar más películas populares bajo demanda.

2. **Pestaña 2: Buscar**
   - **Buscador en Tiempo Real**: Barra de búsqueda interactiva que realiza consultas en tiempo real a la API de TMDb mientras el usuario escribe.
   - **Sugerencias Rápidas**: Botones/chips con ideas de búsqueda predefinidas (ej. *Avengers*, *Spiderman*, *Batman*, *Interstellar*) para facilitar la navegación rápida del usuario.
   - **Resultados en Cuadrícula**: Muestra los resultados en una lista con sus pósters correspondientes.

3. **Pestaña 3: Favoritos**
   - **Agrupación Dinámica**: Muestra la lista de películas guardadas como favoritas por el usuario.
   - **Filtrado por Géneros**: Agrupa de forma dinámica las películas favoritas según sus géneros correspondientes (ej. Acción, Aventura, Drama). Si una película tiene múltiples géneros, se mostrará clasificada en cada uno de ellos. Solo se muestran los géneros que tienen películas agregadas.

4. **Componente de Detalle (Modal)**
   - Se abre al pulsar sobre cualquier película en cualquier pantalla.
   - Muestra el póster, la imagen de fondo, calificación promedio de votos, el año de lanzamiento, géneros de la película, sinopsis detallada y un carrusel horizontal con los rostros e información de los actores principales (reparto/credits).
   - Contiene un botón en forma de **estrella** que permite agregar o remover la película de favoritos de forma persistente, mostrando notificaciones emergentes (toasts) del estado.



## Tecnologías y Dependencias Utilizadas

### Tecnologías Core
* **Angular (v20.3.25)**: Framework web principal para estructurar y gestionar la lógica de la aplicación mediante TypeScript.
* **Ionic Angular (v8.0.0)**: Biblioteca de componentes UI optimizados para diseño y rendimiento móvil.
* **Capacitor (v8.4.1)**: Motor nativo multiplataforma para empaquetar y ejecutar la aplicación como app nativa en iOS y Android.
* **TypeScript (v5.9.0)**: Lenguaje de programación tipado para un código limpio y mantenible.
* **SCSS**: Hojas de estilo Sass para un diseño flexible, variables de tema responsivas e integración con el sistema de diseño de Ionic.

### Dependencias Principales (`package.json`)
* **`@ionic/storage-angular` (v4.0.0)**: Almacenamiento local persistente (SQLite/IndexedDB mediante `localforage`) utilizado para guardar la lista de películas favoritas sin necesidad de un backend.
* **`rxjs` (v7.8.0)**: Librería para programación reactiva utilizando Observables en las peticiones HTTP y flujo de datos.
* **`ionicons` (v7.0.0)**: Paquete oficial de íconos vectoriales de Ionic.
* **`tslib`**: Librería de soporte en tiempo de ejecución para TypeScript.



## Instrucciones para la instalación y ejecución local

Sigue estos pasos para clonar, instalar y ejecutar este proyecto en tu entorno local:

### Prerrequisitos
Asegúrate de tener instalados los siguientes componentes en tu máquina:
1. **Node.js** (Versión 18 o superior recomendada). Puedes descargarlo desde [nodejs.org](https://nodejs.org/).
2. **Angular CLI**:
   ```bash
   npm install -g @angular/cli
   ```
3. **Ionic CLI**:
   ```bash
   npm install -g @ionic/cli
   ```

### 1. Instalación de Dependencias
Abre tu terminal en la raíz del proyecto y ejecuta:
```bash
npm install
```
*Este comando instalará todas las dependencias listadas en el `package.json`, incluyendo Angular, Ionic, Capacitor y el sistema de almacenamiento local.*

### 2. Ejecución Local (Servidor de Desarrollo)
Una vez instaladas las dependencias, inicia el servidor de desarrollo mediante cualquiera de los siguientes comandos:

**Usando npm scripts (Recomendado):**
```bash
npm start
```

**Usando Ionic CLI:**
```bash
ionic serve
```

**Usando Angular CLI:**
```bash
ng serve
```

Una vez compilada correctamente la aplicación, la terminal te indicará que el servidor está escuchando en la dirección:
**[http://localhost:4200](http://localhost:4200)** (o http://localhost:8100 si ejecutas mediante `ionic serve`).

Abre esa URL en tu navegador. Puedes presionar `F12` y activar la **vista de dispositivo móvil** en las herramientas de desarrollo del navegador para experimentar la interfaz móvil nativa de forma óptima.

### 3. Compilación de Producción
Para generar los archivos de producción listos para desplegar en la web o empaquetar con Capacitor:
```bash
npm run build
```
Los archivos optimizados se guardarán en el directorio `www/` o `dist/`.


## Capturas de Pantalla (Flujo de la Aplicación)

<img width="1920" height="912" alt="buscador" src="https://github.com/user-attachments/assets/0ade8a4f-b6f7-473a-bc22-d1b720264cbb" />
<img width="1920" height="912" alt="favoritos" src="https://github.com/user-attachments/assets/1def848e-5801-44b2-ab8e-41d394062772" />
<img width="1920" height="912" alt="modal" src="https://github.com/user-attachments/assets/e317bef8-1d09-4d07-a2b2-660289f4b549" />
<img width="1920" height="912" alt="home" src="https://github.com/user-attachments/assets/f0c3976b-f09b-4b6e-b3b4-22dbeca58456" />
<img width="1920" height="924" alt="carga" src="https://github.com/user-attachments/assets/7a181521-96a3-4bbe-a842-004f7fd8061f" />



## Créditos y Agradecimientos

* **API de Películas**: Toda la información, pósters e imágenes son proporcionados por [The Movie Database (TMDb)](https://www.themoviedb.org/).
* **Framework base**: Plantilla inicial creada con [Ionic Framework starter template](https://ionicframework.com/).

