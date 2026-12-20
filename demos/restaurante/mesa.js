const buscar = selector => document.querySelector(selector);
const filtros = document.querySelectorAll('.filtros button');
for (const filtro of filtros) {
  filtro.onclick = () => {
    for (const opcion of filtros) {
      opcion.setAttribute('aria-pressed', opcion === filtro);
      document.getElementById(opcion.getAttribute('aria-controls')).hidden = opcion !== filtro;
    }
  };
}

const modal = buscar('dialog');
const formulario = buscar('#reserva');
const {fecha, personas} = formulario.elements;
const resultado = buscar('#resultado');
const formato = new Intl.DateTimeFormat('es-MX', {weekday: 'long', day: 'numeric', month: 'long'});

// La demo ofrece los próximos 14 días en San Luis Potosí, excepto los lunes.
function prepararFechas() {
  const reloj = new Intl.DateTimeFormat('es-MX', {timeZone: 'America/Mexico_City', day: 'numeric', month: 'numeric', year: 'numeric'});
  const partes = Object.fromEntries(reloj.formatToParts(new Date()).map(p => [p.type, p.value]));
  const dia = new Date(partes.year, partes.month - 1, partes.day, 12);
  fecha.replaceChildren();
  for (let i = 1; i <= 14; i++) {
    dia.setDate(dia.getDate() + 1);
    if (dia.getDay() !== 1) fecha.add(new Option(formato.format(dia), dia.getTime()));
  }
}

function horarios() {
  const domingo = new Date(Number(fecha.value)).getDay() === 0;
  const horas = domingo ? [13, 14, 15, 16] : [13, 14, 15, 17, 19, 20];
  const contenedor = buscar('.horas');
  contenedor.replaceChildren();
  for (const hora of horas) {
    if (Number(personas.value) > 4 && [14, 19].includes(hora)) continue;
    const opcion = document.createElement('label');
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'hora';
    radio.value = hora + ':00';
    radio.required = true;
    radio.checked = !contenedor.childElementCount;
    opcion.append(radio, radio.value);
    contenedor.append(opcion);
  }
}

function editar() {
  formulario.hidden = false;
  resultado.hidden = true;
  buscar('#titulo-reserva').textContent = 'Tu mesa';
}
for (const boton of document.querySelectorAll('.reservar')) {
  boton.onclick = () => {
    prepararFechas();
    horarios();
    editar();
    modal.showModal();
  };
}
fecha.onchange = personas.onchange = horarios;
buscar('.cerrar').onclick = () => modal.close();
buscar('#cambiar').onclick = () => { editar(); personas.focus(); };

formulario.onsubmit = evento => {
  evento.preventDefault();
  const hora = new FormData(formulario).get('hora');
  buscar('#titulo-reserva').textContent = 'Reserva de prueba';
  buscar('#resultado p').textContent = 'Mesa para ' + personas.selectedOptions[0].text +
    ' el ' + fecha.selectedOptions[0].text + ' a las ' + hora + '.';
  formulario.hidden = true;
  resultado.hidden = false;
  buscar('#cambiar').focus();
};
