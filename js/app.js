/* ----------------------- Seleccionamos los elementos ---------------------- */
const spanYear = document.querySelector('#year');
const container = document.querySelector('#container');
const year = new Date();

spanYear.textContent = year.getFullYear();


/* --------- FUNCIÓN 1: Recibe el listado de peliculas y las muestra -------- */
const mostrarPeliculas = (peliculas) => {
    peliculas.forEach( item => {
       
        const li = document.createElement('li');
        li.classList.add('card');

        const a = document.createElement('a');
        a.setAttribute('href', 'detalle.html');

        const img = document.createElement('img');
        img.setAttribute('src', item.portada)
        img.setAttribute('alt', item.titulo);

        const h2 = document.createElement('h2');
        h2.textContent = item.titulo;
        
        const p = document.createElement('p');
        p.textContent = item.estreno;


        a.appendChild( img );
        a.appendChild( h2);
        a.appendChild( p );

        li.appendChild( a);
        container.appendChild( li );
    });

}

mostrarPeliculas( peliculas );