const plan = document.querySelector('#plan');
const lista = document.querySelector('#conceptos');
const total = document.querySelector('#total');
const pesos = valor => '$' + valor.toLocaleString('es-MX');

function calcular() {
  const datos = new FormData(plan);
  const empresa = datos.get('perfil') === 'empresa';
  const conceptos = [
    [empresa ? 'Plan empresa' : 'Plan independiente', empresa ? 2400 : 1200],
    [plan.elements.volumen.selectedOptions[0].text, Number(datos.get('volumen'))]
  ];
  if (datos.has('nomina')) conceptos.push(['Nómina', 600]);
  if (datos.has('sesion')) conceptos.push(['Sesión mensual', 350]);

  lista.replaceChildren();
  let suma = 0;
  for (const [nombre, precio] of conceptos) {
    const fila = document.createElement('li');
    const importe = document.createElement('span');
    importe.textContent = precio ? pesos(precio) : 'Incluido';
    fila.append(nombre + ' ', importe);
    lista.append(fila);
    suma += precio;
  }
  total.value = pesos(suma);
}

plan.addEventListener('change', calcular);
plan.addEventListener('reset', () => requestAnimationFrame(calcular));
calcular();

document.querySelector('#descargar').onclick = () => {
  const lineas = [
    'Saldo · Cotización de muestra',
    ...Array.from(lista.children, fila => fila.textContent),
    'Total mensual ' + total.value + ' MXN',
    'Precios ficticios. Demo de ARA Soluciones Tecnológicas.'
  ];
  const archivo = new Blob(['\uFEFF', lineas.join('\r\n')], {type: 'text/plain;charset=utf-8'});
  const enlace = document.createElement('a');
  enlace.href = URL.createObjectURL(archivo);
  enlace.download = 'saldo-plan-de-muestra.txt';
  enlace.click();
  setTimeout(() => URL.revokeObjectURL(enlace.href), 1000);
};
