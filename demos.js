// La portada usa los mismos enlaces e imágenes que las tarjetas de servicios.
const demos = document.querySelectorAll('.demo');
const vista = document.querySelector('#vista');
const controles = document.querySelector('.controles');
let seleccion = 0;

function cambiar(paso) {
    seleccion = (seleccion + paso + demos.length) % demos.length;
    const demo = demos[seleccion];
    vista.href = demo.href;
    vista.querySelector('img').src = demo.querySelector('img').src;
    vista.querySelector('span').textContent = demo.querySelector('span').textContent;
    document.querySelector('#numero').textContent = '0' + (seleccion + 1) + ' / 0' + demos.length;
}

controles.firstElementChild.onclick = () => cambiar(-1);
controles.lastElementChild.onclick = () => cambiar(1);
controles.hidden = false;
