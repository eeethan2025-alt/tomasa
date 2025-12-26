// Año dinámico en el footer
document.getElementById('year').textContent = new Date().getFullYear();

// Platos: escalable. Agregá más objetos para sumar tarjetas automáticamente.
const platos = [
  {
    titulo: '.',
    desc: '.',
    precio: '.',
    img: 'img/Captura de pantalla 2025-12-26 163138.png'
  },
  {
    titulo: '.',
    desc: '.',
    precio: '.',
    img: 'img/Captura de pantalla 2025-12-26 163226.png'
  },
  {
    titulo: 'Pesca del día',
    desc: '.',
    precio: '.',
    img: 'img/Captura de pantalla 2025-12-26 163257.png'
  },
  {
    titulo: '.',
    desc: '..',
    precio: '.',
    img: 'img/Captura de pantalla 2025-12-26 163328.png'
  }
];

// Render dinámico de tarjetas
const grid = document.getElementById('platosGrid');

function crearTarjeta(plato) {
  const card = document.createElement('article');
  card.className = 'card';

  const img = document.createElement('img');
  img.src = plato.img;
  img.alt = plato.titulo;

  const body = document.createElement('div');
  body.className = 'card-body';

  const h = document.createElement('h4');
  h.className = 'card-title';
  h.textContent = plato.titulo;

  const p = document.createElement('p');
  p.className = 'card-desc';
  p.textContent = plato.desc;

  const meta = document.createElement('div');
  meta.className = 'card-meta';

  const precio = document.createElement('span');
  precio.className = 'badge';
  precio.textContent = plato.precio;

  const cta = document.createElement('a');
  cta.href = '#contacto';
  cta.className = 'btn btn-primary';
  cta.textContent = 'Reservar';

  meta.appendChild(precio);
  meta.appendChild(cta);

  body.appendChild(h);
  body.appendChild(p);
  body.appendChild(meta);

  card.appendChild(img);
  card.appendChild(body);

  return card;
}

// Insertar tarjetas en la grilla
platos.forEach(plato => grid.appendChild(crearTarjeta(plato)));
