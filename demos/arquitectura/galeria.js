const obras = [
  {
    nombre: 'Casa Tierra', imagen: 'casa', lugar: 'San Luis Potosí', anio: 2025, tipo: 'Vivienda', area: 285,
    alt: 'Patio de Casa Tierra con un olivo y un espejo de agua frente a la fachada de tierra compactada.',
    texto: 'El patio se trazó alrededor de un olivo que ya habitaba el terreno. Los muros de tierra compactada guardan el fresco de la mañana y una lámina de agua lleva la luz hasta el comedor.'
  },
  {
    nombre: 'Refugio Pino', imagen: 'bosque', lugar: 'Valle de Bravo', anio: 2024, tipo: 'Casa de descanso', area: 160,
    alt: 'Casa de madera y concreto suspendida sobre el suelo entre los pinos del bosque.',
    texto: 'Un solo volumen se eleva sobre la pendiente para dejar pasar el agua de lluvia. La terraza prolonga la sala hacia el bosque y el alero permite disfrutarla incluso en los días de tormenta.'
  },
  {
    nombre: 'Taller Barro', imagen: 'taller', lugar: 'Oaxaca', anio: 2023, tipo: 'Interiorismo comercial', area: 96,
    alt: 'Piezas de cerámica entre arcos en un interior iluminado por el sol de la tarde.',
    texto: 'Tres arcos ordenan el recorrido entre las piezas de un taller de cerámica. La luz de la tarde recorre los acabados de cal y revela las marcas que dejan las manos sobre el barro.'
  }
];

const buscar = selector => document.querySelector(selector);
const galeria = buscar('.galeria');
const foto = buscar('.foto');
const indice = buscar('#obras');
const detalle = buscar('#detalle');
let posicion = 0;

function mostrar(numero) {
  posicion = (numero + obras.length) % obras.length;
  const obra = obras[posicion];
  foto.src = 'media/' + obra.imagen + '.webp';
  foto.alt = obra.alt;
  buscar('h1').textContent = obra.nombre;
  buscar('#lugar').textContent = obra.lugar + ', México   /   ' + obra.anio;
  buscar('#actual').textContent = String(posicion + 1).padStart(2, '0');
  galeria.style.setProperty('--avance', (posicion + 1) / obras.length);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    foto.animate([{opacity: 0.55}, {opacity: 1}], {duration: 420});
  }
}

obras.forEach((obra, i) => {
  const boton = document.createElement('button');
  const mini = new Image();
  mini.src = 'media/' + obra.imagen + '.webp';
  mini.alt = '';
  const anio = document.createElement('small');
  anio.textContent = obra.anio;
  boton.append(mini, obra.nombre, anio);
  boton.onclick = () => {
    mostrar(i);
    indice.close();
  };
  buscar('.lista').append(boton);
});

buscar('#indice').onclick = () => indice.showModal();
buscar('#anterior').onclick = () => mostrar(posicion - 1);
buscar('#siguiente').onclick = () => mostrar(posicion + 1);
buscar('#ficha').onclick = () => {
  const obra = obras[posicion];
  buscar('#titulo-obra').textContent = obra.nombre;
  buscar('.mini').src = foto.src;
  buscar('.mini').alt = foto.alt;
  buscar('.datos').textContent = [obra.tipo, obra.lugar, obra.area + ' m²', obra.anio].join('  ·  ');
  buscar('.texto').textContent = obra.texto;
  detalle.showModal();
};

galeria.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') mostrar(posicion - 1);
  if (e.key === 'ArrowRight') mostrar(posicion + 1);
});
let inicio;
galeria.addEventListener('touchstart', e => { inicio = e.touches[0]; }, {passive: true});
galeria.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - inicio.clientX;
  const dy = e.changedTouches[0].clientY - inicio.clientY;
  if (Math.abs(dx) > Math.max(60, Math.abs(dy))) mostrar(posicion - Math.sign(dx));
});
