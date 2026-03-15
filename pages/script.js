// Datos de negocios (basado en la imagen proporcionada)
const negocios = [
  {
    id: 1,
    nombre: 'MultiRepuestos SD',
    tipo: 'reparación',
    ubicacion: 'Santo Domingo',
    lat: 18.4861,
    lng: -69.9312,
    reseñas: [5, 4, 4, 4, 3, 5],
    promedio: 4.2,
    descripcion: 'Taller mecánico general y venta de repuestos originales.',
    imagen: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=60&w=500',
    telefono: '+1 809-555-1234',
    email: 'info@multirepuestos.com',
    horario: 'Lun-Vie 8:00-18:00, Sáb 8:00-14:00'
  },
  {
    id: 2,
    nombre: 'FerreCentro Santiago',
    tipo: 'tienda',
    ubicacion: 'Santiago',
    lat: 19.4517,
    lng: -70.6970,
    reseñas: [5, 5, 4, 5, 4, 5],
    promedio: 4.5,
    descripcion: 'Ferretería industrial y soluciones para el hogar.',
    imagen: 'https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8?auto=format&fit=crop&q=60&w=500',
    telefono: '+1 809-555-5678',
    email: 'ventas@ferrecentro.com',
    horario: 'Lun-Sáb 7:30-19:00, Dom 9:00-13:00'
  },
  {
    id: 3,
    nombre: 'Bici Punta Cana',
    tipo: 'reparación y venta',
    ubicacion: 'Punta Cana',
    lat: 18.5601,
    lng: -68.3725,
    reseñas: [5, 5, 5, 4, 5, 4, 5],
    promedio: 4.8,
    descripcion: 'Venta, accesorios y el mejor taller de bicicletas.',
    imagen: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=60&w=500',
    telefono: '+1 809-555-9012',
    email: 'info@bicipuntacana.com',
    horario: 'Lun-Dom 9:00-20:00'
  },
  {
    id: 4,
    nombre: 'Lavandería La Vega',
    tipo: 'servicio',
    ubicacion: 'La Vega',
    lat: 19.2240,
    lng: -70.5296,
    reseñas: [4, 4, 4, 5, 3, 4],
    promedio: 4.0,
    descripcion: 'Lavado en seco, planchado y cuidado de prendas delicadas.',
    imagen: 'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&q=60&w=500',
    telefono: '+1 809-555-3456',
    email: 'lavanderia@lavega.com',
    horario: 'Lun-Sáb 8:00-20:00'
  },
  {
    id: 5,
    nombre: 'Calzado Bonao',
    tipo: 'tienda zapatos',
    ubicacion: 'Bonao',
    lat: 18.9421,
    lng: -70.4094,
    reseñas: [4, 3, 5, 4, 4, 5, 3],
    promedio: 4.1,
    descripcion: 'Reparación artesanal y venta de calzado de cuero.',
    imagen: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=60&w=500',
    telefono: '+1 809-555-7890',
    email: 'calzado@bonao.com',
    horario: 'Lun-Vie 9:00-18:00, Sáb 9:00-15:00'
  },
  {
    id: 6,
    nombre: 'Frío Express',
    tipo: 'reparación',
    ubicacion: 'Santiago',
    lat: 19.4617,
    lng: -70.6870,
    reseñas: [5, 4, 3, 4, 4],
    promedio: 3.9,
    descripcion: 'Expertos en refrigeración industrial y aires acondicionados.',
    imagen: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=60&w=500',
    telefono: '+1 809-555-4321',
    email: 'servicio@frioexpress.com',
    horario: 'Lun-Vie 8:00-17:00, Sáb 8:00-12:00'
  }
];

// Inicialización cuando el DOM está listo
document.addEventListener('DOMContentLoaded', function() {
  inicializarModoOscuro();
  renderizarNegocios();
  renderizarRanking();
  renderizarBarras();
  inicializarMapa();
  inicializarBuscador();
  inicializarFormularioReseña();
  inicializarPopovers();
  inicializarEfectosHover();
  inicializarBadges();
  inicializarBotones();
});

// ==================== MODO OSCURO ====================
function inicializarModoOscuro() {
  const darkToggle = document.getElementById('darkToggle');
  const body = document.body;

  function setDarkMode(enable) {
    if (enable) {
      body.classList.add('dark-mode');
      darkToggle.innerHTML = '<i class="bi bi-brightness-high"></i> Modo';
    } else {
      body.classList.remove('dark-mode');
      darkToggle.innerHTML = '<i class="bi bi-moon-stars"></i> Modo';
    }
    localStorage.setItem('seekzyDark', enable ? 'dark' : 'light');
  }

  // Verificar preferencia guardada
  const savedMode = localStorage.getItem('seekzyDark');
  if (savedMode === 'dark') {
    setDarkMode(true);
  } else if (savedMode === 'light') {
    setDarkMode(false);
  } else {
    // Si no hay preferencia, verificar preferencia del sistema
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDarkMode(prefersDark);
  }

  darkToggle.addEventListener('click', () => setDarkMode(!body.classList.contains('dark-mode')));
}

// ==================== RENDERIZAR NEGOCIOS ====================
function renderizarNegocios() {
  const container = document.getElementById('negociosContainer');
  if (!container) return;

  container.innerHTML = negocios.map(negocio => `
    <div class="col-md-4">
      <div class="card h-100 hover-scale" onclick="mostrarDetallesNegocio(${negocio.id})">
        <img src="${negocio.imagen}" class="card-img-top img-responsive" alt="${negocio.nombre}">
        <div class="card-body">
          <h5 class="card-title"><i class="bi bi-tools" style="color: #E67E22;"></i> ${negocio.nombre}</h5>
          <p class="card-text">${negocio.descripcion}</p>
          <div class="d-flex justify-content-between align-items-center">
            <span class="badge" style="background-color: #E67E22; color: white;">
              <i class="bi bi-star-fill"></i> ${negocio.promedio}
            </span>
            <small class="text-muted"><i class="bi bi-geo-alt"></i> ${negocio.ubicacion}</small>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

// ==================== MOSTRAR DETALLES DEL NEGOCIO (SweetAlert) ====================
window.mostrarDetallesNegocio = function(id) {
  const negocio = negocios.find(n => n.id === id);
  if (!negocio) return;

  // Generar estrellas para mostrar
  const estrellas = '★'.repeat(Math.round(negocio.promedio)) + '☆'.repeat(5 - Math.round(negocio.promedio));
  
  Swal.fire({
    title: negocio.nombre,
    html: `
      <div style="text-align: left;">
        <img src="${negocio.imagen}" alt="${negocio.nombre}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 10px; margin-bottom: 15px;">
        <p><strong>📍 Ubicación:</strong> ${negocio.ubicacion}</p>
        <p><strong>🔧 Tipo:</strong> ${negocio.tipo}</p>
        <p><strong>⭐ Calificación:</strong> ${negocio.promedio} ${estrellas}</p>
        <p><strong>📝 Descripción:</strong> ${negocio.descripcion}</p>
        <p><strong>📞 Teléfono:</strong> ${negocio.telefono}</p>
        <p><strong>✉️ Email:</strong> ${negocio.email}</p>
        <p><strong>🕒 Horario:</strong> ${negocio.horario}</p>
      </div>
    `,
    showCloseButton: true,
    showCancelButton: true,
    cancelButtonText: 'Cerrar',
    confirmButtonText: 'Reseñar este negocio',
    confirmButtonColor: '#E67E22',
    background: document.body.classList.contains('dark-mode') ? '#1e1e2a' : '#fff',
    color: document.body.classList.contains('dark-mode') ? '#fff' : '#000'
  }).then((result) => {
    if (result.isConfirmed) {
      // Abrir modal de reseña con el nombre pre-llenado
      document.getElementById('lugarNombre').value = negocio.nombre;
      const reseñaModal = new bootstrap.Modal(document.getElementById('reseñaModal'));
      reseñaModal.show();
    }
  });
};

// ==================== RENDERIZAR RANKING ====================
function renderizarRanking() {
  const rankingList = document.getElementById('listaRanking');
  if (!rankingList) return;

  // Ordenar de peor a mejor (menor promedio primero)
  const sorted = [...negocios].sort((a, b) => a.promedio - b.promedio);
  
  rankingList.innerHTML = sorted.map(n => {
    const estrellas = '★'.repeat(Math.round(n.promedio)) + '☆'.repeat(5 - Math.round(n.promedio));
    return `<li class="list-group-item d-flex justify-content-between align-items-center">
      <span><i class="bi bi-shop"></i> ${n.nombre}</span>
      <span class="badge rounded-pill" style="background-color: #E67E22; color: white;">
        ${n.promedio.toFixed(1)} <span class="rating-star">${estrellas}</span>
      </span>
    </li>`;
  }).join('');
}

// ==================== RENDERIZAR BARRAS DE ESTADÍSTICAS ====================
function renderizarBarras() {
  const statsDiv = document.getElementById('estadisticaBarras');
  if (!statsDiv) return;

  // Contar negocios por rango de calificación
  const rangos = [0, 0, 0, 0, 0];
  negocios.forEach(n => {
    const p = n.promedio;
    if (p < 2) rangos[0]++;
    else if (p < 3) rangos[1]++;
    else if (p < 4) rangos[2]++;
    else if (p < 5) rangos[3]++;
    else rangos[4]++;
  });

  const total = negocios.length;
  statsDiv.innerHTML = '';
  
  const labels = ['★1-2', '★2-3', '★3-4', '★4-5', '★5'];
  labels.forEach((label, i) => {
    const porcentaje = (rangos[i] / total) * 100 || 0;
    statsDiv.innerHTML += `
      <p class="mb-1">${label} <span class="float-end">${rangos[i]}</span></p>
      <div class="estadistica-bar">
        <div class="estadistica-fill" style="width: ${porcentaje}%;"></div>
      </div>
    `;
  });
}

// ==================== INICIALIZAR MAPA ====================
function inicializarMapa() {
  const mapElement = document.getElementById('mapid');
  if (!mapElement) return;

  // Centro aproximado de República Dominicana
  const map = L.map('mapid').setView([18.7357, -70.1627], 8);
  
  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
  }).addTo(map);

  // Agregar marcadores para cada negocio
  negocios.forEach(n => {
    const marker = L.marker([n.lat, n.lng]).addTo(map);
    const estrellas = '★'.repeat(Math.round(n.promedio)) + '☆'.repeat(5 - Math.round(n.promedio));
    
    marker.bindPopup(`
      <b>${n.nombre}</b><br>
      ⭐ ${n.promedio.toFixed(1)} ${estrellas}<br>
      ${n.ubicacion}<br>
      <button class="btn btn-sm btn-warning mt-2" onclick="mostrarDetallesNegocio(${n.id})" style="background-color: #E67E22; color: white; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer;">
        Ver detalles
      </button>
    `);
  });
}

// ==================== INICIALIZAR BUSCADOR ====================
function inicializarBuscador() {
  const inputBuscar = document.getElementById('buscadorInteligente');
  const autocompleteDiv = document.getElementById('autocompleteList');
  
  if (!inputBuscar) return;

  // Lista de sugerencias basada en los negocios
  const sugerencias = [
    'reparar iPhone',
    'taller mecánico',
    'arreglar bicicleta',
    'repuestos La Vega',
    'lavandería Bonao',
    'aire acondicionado Santiago',
    ...negocios.map(n => n.nombre),
    ...negocios.map(n => n.tipo),
    ...negocios.map(n => n.ubicacion)
  ].filter((v, i, a) => a.indexOf(v) === i); 

  inputBuscar.addEventListener('input', function() {
    const val = this.value.toLowerCase().trim();
    autocompleteDiv.innerHTML = '';
    
    if (val.length < 2) return;

    const filtradas = sugerencias
      .filter(s => s.toLowerCase().includes(val))
      .slice(0, 5);

    filtradas.forEach(m => {
      const div = document.createElement('div');
      div.classList.add('autocomplete-item');
      div.innerHTML = `<i class="bi bi-search"></i> ${m}`;
      div.onclick = () => {
        inputBuscar.value = m;
        autocompleteDiv.innerHTML = '';
        buscarNegocios(m);
      };
      autocompleteDiv.appendChild(div);
    });
  });

  // Cerrar autocompletado al hacer clic fuera
  document.addEventListener('click', function(e) {
    if (!e.target.closest('.search-container')) {
      autocompleteDiv.innerHTML = '';
    }
  });
}

// ==================== BUSCAR NEGOCIOS ====================
function buscarNegocios(termino) {
  const terminoLower = termino.toLowerCase();
  
  const resultados = negocios.filter(n =>
    n.nombre.toLowerCase().includes(terminoLower) ||
    n.descripcion.toLowerCase().includes(terminoLower) ||
    n.ubicacion.toLowerCase().includes(terminoLower) ||
    n.tipo.toLowerCase().includes(terminoLower)
  );

  if (resultados.length > 0) {
    const nombres = resultados.map(r => r.nombre).join(', ');
    Swal.fire({
      title: '¡Negocios encontrados!',
      html: `Encontramos ${resultados.length} negocio(s) relacionado(s) con "<strong>${termino}</strong>":<br><br>${nombres}`,
      icon: 'success',
      confirmButtonColor: '#E67E22'
    });
  } else {
    Swal.fire({
      title: 'Sin resultados',
      html: `No encontramos negocios relacionados con "<strong>${termino}</strong>"`,
      icon: 'info',
      confirmButtonColor: '#E67E22'
    });
  }
}

// ==================== INICIALIZAR FORMULARIO DE RESEÑAS ====================
function inicializarFormularioReseña() {
  const form = document.getElementById('reviewForm');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nombre = document.getElementById('lugarNombre').value;
    const estrellas = document.getElementById('reviewStars').value;
    const comentario = document.getElementById('reviewText').value;

    // Buscar si el negocio existe
    const negocioExistente = negocios.find(n => 
      n.nombre.toLowerCase() === nombre.toLowerCase()
    );

    Swal.fire({
      title: '¡Reseña enviada!',
      html: `
        <strong>${nombre}</strong><br>
        Calificación: ${'★'.repeat(parseInt(estrellas))}${'☆'.repeat(5 - parseInt(estrellas))}<br>
        Comentario: "${comentario || 'Sin comentario'}"<br><br>
        ${negocioExistente ? '¡Gracias por reseñar este negocio!' : 'Tu reseña ayudará a otros usuarios.'}
      `,
      icon: 'success',
      confirmButtonColor: '#E67E22',
      background: document.body.classList.contains('dark-mode') ? '#1e1e2a' : '#fff',
      color: document.body.classList.contains('dark-mode') ? '#fff' : '#000'
    });

    // Cerrar modal y resetear formulario
    const modal = bootstrap.Modal.getInstance(document.getElementById('reseñaModal'));
    if (modal) modal.hide();
    form.reset();
  });
}

// ==================== FUNCIÓN PARA MOSTRAR VIDEO MODAL ====================
window.mostrarVideoModal = function() {
  const videoModal = new bootstrap.Modal(document.getElementById('videoModal'));
  videoModal.show();
};

// ==================== INICIALIZAR POPOVERS ====================
function inicializarPopovers() {
  const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
  popoverTriggerList.forEach(function(popoverTriggerEl) {
    new bootstrap.Popover(popoverTriggerEl);
  });
}

// ==================== INICIALIZAR EFECTOS HOVER ====================
function inicializarEfectosHover() {
  // Botón flotante de comentar
  const comentarBtn = document.getElementById('comentarBtn');
  if (comentarBtn) {
    comentarBtn.addEventListener('mouseenter', function() {
      this.style.backgroundColor = '#BF5B1A';
      this.style.transform = 'translateY(-3px) scale(1.05)';
    });
    comentarBtn.addEventListener('mouseleave', function() {
      this.style.backgroundColor = '#E67E22';
      this.style.transform = 'translateY(0) scale(1)';
    });
  }

  // Botón de mailto con efecto
  const mailtoBtn = document.getElementById('mailtoBtn');
  if (mailtoBtn) {
    mailtoBtn.addEventListener('mouseenter', function() {
      this.innerHTML = '<i class="bi bi-envelope-fill"></i> Enviar correo ahora';
    });
    mailtoBtn.addEventListener('mouseleave', function() {
      this.innerHTML = '<i class="bi bi-envelope"></i> soporte@seekzy.com';
    });
  }
}

// ==================== INICIALIZAR BADGES DE BÚSQUEDA ====================
function inicializarBadges() {
  const badgeMovil = document.getElementById('badgeMovil');
  const badgeTaller = document.getElementById('badgeTaller');
  const inputBuscar = document.getElementById('buscadorInteligente');

  if (badgeMovil) {
    badgeMovil.addEventListener('click', function() {
      inputBuscar.value = 'arreglar móvil';
      this.style.backgroundColor = '#E67E22';
      buscarNegocios('arreglar móvil');
    });
  }

  if (badgeTaller) {
    badgeTaller.addEventListener('click', function() {
      inputBuscar.value = 'taller Santiago';
      this.style.backgroundColor = '#E67E22';
      buscarNegocios('taller Santiago');
    });
  }
}

// ==================== INICIALIZAR BOTONES ====================
function inicializarBotones() {
  // Botón de alerta dinámica
  const btnAlerta = document.getElementById('btnMostrarAlerta');
  if (btnAlerta) {
    btnAlerta.addEventListener('click', function() {
      const alertaDiv = document.getElementById('alertaDinamica');
      alertaDiv.innerHTML = `
        <div class="alert alert-info alert-dismissible fade show">
          <i class="bi bi-info-circle"></i> ¡Explora servicios locales! Puedes hacer clic en cualquier negocio para ver más detalles.
          <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
      `;
    });
  }

  // Botón de mostrar modal info
  const btnModal = document.getElementById('btnMostrarModal');
  if (btnModal) {
    btnModal.addEventListener('click', function() {
      const infoModal = new bootstrap.Modal(document.getElementById('infoModal'));
      infoModal.show();
    });
  }

  // Smooth scroll para los enlaces del navbar
  document.querySelectorAll('.nav-link[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// ==================== FUNCIÓN PARA COMPARTIR EN REDES SOCIALES ====================
window.compartirRedSocial = function(red) {
  const url = encodeURIComponent(window.location.href);
  const titulo = encodeURIComponent('Seekzy RD - Encuentra los mejores negocios en Rep. Dominicana');
  
  let shareUrl = '';
  
  switch(red) {
    case 'facebook':
      shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
      break;
    case 'twitter':
      shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${titulo}`;
      break;
    case 'linkedin':
      shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
      break;
    case 'whatsapp':
      shareUrl = `https://wa.me/?text=${titulo}%20${url}`;
      break;
  }
  
  if (shareUrl) {
    window.open(shareUrl, '_blank', 'width=600,height=400');
  }
};

// ==================== EXPONER FUNCIONES GLOBALES ====================
window.mostrarDetallesNegocio = mostrarDetallesNegocio;
window.mostrarVideoModal = mostrarVideoModal;
window.buscarNegocios = buscarNegocios;
window.compartirRedSocial = compartirRedSocial;