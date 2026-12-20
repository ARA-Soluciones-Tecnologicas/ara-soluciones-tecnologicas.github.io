const formulario = document.querySelector('.contacto_formulario');
const solucion = formulario.elements.namedItem('solucion');

// Solo utilizamos los textos de estas tres demos, nunca texto libre de la URL.
const referencias = {
    arquitectura: ['esencial', 'Me interesa un portafolio para mostrar mi trabajo, como en la demo de Linde Arquitectura.'],
    contabilidad: ['profesional', 'Me interesa un cotizador para mis servicios, como en la demo de Saldo Contabilidad.'],
    restaurante: ['avanzado', 'Me interesa un sistema de reservas, como en la demo de Rizo Trattoria.'],
};
const demo = new URLSearchParams(location.search).get('demo');
const proyecto = formulario.elements.namedItem('proyecto');
if (Object.hasOwn(referencias, demo) && !proyecto.value) {
    [solucion.value, proyecto.value] = referencias[demo];
}

for (const enlace of document.querySelectorAll('[data-solucion]')) {
    enlace.addEventListener('click', (evento) => {
        if (evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;
        solucion.value = enlace.dataset.solucion;
    });
}

const canales = {
    correo(mensaje) {
        const asunto = encodeURIComponent('Nuevo proyecto web para ARA');
        return `mailto:${formulario.dataset.correo}?subject=${asunto}&body=${encodeURIComponent(mensaje)}`;
    },
    whatsapp(mensaje) {
        const destino = new URL(`https://wa.me/${formulario.dataset.whatsapp}`);
        destino.searchParams.set('text', mensaje);
        return destino.href;
    },
};

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const canal = canales[evento.submitter?.value];
    if (!canal) return;

    const datos = new FormData(formulario);
    const mensaje = [
        'Hola, ARA. Me gustaría conversar sobre un proyecto web.',
        '',
        `Nombre: ${datos.get('nombre').trim()}`,
        `Solución: ${solucion.selectedOptions[0].text}`,
        '',
        datos.get('proyecto').trim(),
    ].join('\r\n');
    window.location.assign(canal(mensaje));
});

for (const boton of formulario.querySelectorAll('button[type="submit"]')) {
    boton.disabled = false;
}
