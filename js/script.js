// ============================================
// 1. BASE DE DATOS SIMULADA 
// ============================================


const negocios = [
    { 
        id: 1, 
        nombre: 'MultiRepuestos SD', 
        reseñas: [5, 4, 4, 5, 3, 4], 
        ubicacion: 'Santo Domingo',
        categoria: 'Taller Mecánico',
        horario: 'Lun-Vie 8am-6pm, Sáb 8am-1pm',
        imagen: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=500',
        promedio: 4.2,
        telefono: '+1 809-555-1234',
        email: 'info@multirepuestos.com',
        descripcion: 'Taller mecánico general y venta de repuestos originales.',
        pagina: 'tiendas/multirepuestos-sd.html' 
    },
    { 
        id: 2, 
        nombre: 'FerreCentro Santiago', 
        reseñas: [5, 5, 4, 5, 4, 5], 
        ubicacion: 'Santiago',
        categoria: 'Ferretería',
        horario: 'Lun-Sáb 7am-7pm',
        imagen: 'https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8?auto=format&fit=crop&q=80&w=500',
        promedio: 4.5,
        telefono: '+1 809-555-5678',
        email: 'ventas@ferrecentro.com',
        descripcion: 'Ferretería industrial y soluciones para el hogar.',
        pagina: 'tiendas/ferrecentro-santiago.html'
    },
    { 
        id: 3, 
        nombre: 'Bici Punta Cana', 
        reseñas: [5, 5, 5, 4, 5, 4, 5], 
        ubicacion: 'Punta Cana',
        categoria: 'Tienda de Bicicletas',
        horario: 'Lun-Dom 9am-6pm',
        imagen: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=500',
        promedio: 4.8,
        telefono: '+1 809-555-9012',
        email: 'info@bicipuntacana.com',
        descripcion: 'Venta, accesorios y el mejor taller de bicicletas.',
        pagina: 'tiendas/bici-puntacana.html'
    },
    { 
        id: 4, 
        nombre: 'Lavandería La Vega', 
        reseñas: [4, 4, 4, 5, 3, 4], 
        ubicacion: 'La Vega',
        categoria: 'Lavandería',
        horario: 'Lun-Sáb 8am-8pm',
        imagen: 'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&q=80&w=500',
        promedio: 4.0,
        telefono: '+1 809-555-3456',
        email: 'lavanderia@lavega.com',
        descripcion: 'Lavado en seco, planchado y cuidado de prendas delicadas.',
        pagina: 'tiendas/lavanderia-lavega.html'
    },
    { 
        id: 5, 
        nombre: 'Calzado Bonao', 
        reseñas: [4, 3, 5, 4, 4, 5, 3], 
        ubicacion: 'Bonao',
        categoria: 'Reparación de Calzado',
        horario: 'Lun-Vie 9am-5pm',
        imagen: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=500',
        promedio: 4.1,
        telefono: '+1 809-555-7890',
        email: 'calzado@bonao.com',
        descripcion: 'Reparación artesanal y venta de calzado de cuero.',
        pagina: 'tiendas/calzado-bonao.html'
    },
    { 
        id: 6, 
        nombre: 'Frío Express', 
        reseñas: [5, 4, 3, 4, 4], 
        ubicacion: 'Santiago',
        categoria: 'Reparación de Neveras',
        horario: 'Lun-Vie 8am-4pm',
        imagen: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=500',
        promedio: 3.9,
        telefono: '+1 809-555-4321',
        email: 'servicio@frioexpress.com',
        descripcion: 'Expertos en refrigeración industrial y aires acondicionados.',
        pagina: 'tiendas/frio-express.html'
    }
];

// ============================================
// 2. FUNCIONES PARA CALCULAR PROMEDIOS
// ============================================

/**
 * Calcula el promedio para las reseñas
 * @param {Array} arr 
 * @returns {number} 
 */
function calcularPromedio(arr) {
    if (!arr || arr.length === 0) return 0;
    const suma = arr.reduce((total, valor) => total + valor, 0);
    return Math.round((suma / arr.length) * 10) / 10;
}

/**
 * Agrega una nueva reseña a un negocio
 * @param {number} idNegocio 
 * @param {number} valoracion 
 */
function agregarReseña(idNegocio, valoracion) {
    // Buscar el negocio por ID
    const negocio = negocios.find(n => n.id === idNegocio);
    if (negocio) {
        // Agregar la nueva reseña
        negocio.reseñas.push(parseInt(valoracion));
        // Recalcular promedio
        negocio.promedio = calcularPromedio(negocio.reseñas);
        // Actualizar todo lo que depende de las reseñas
        actualizarRanking();
        renderizarCards();
        mostrarAlerta('¡Reseña agregada con éxito!', 'success');
    }
}

// ============================================
// 3. RENDERIZADO DE CARDS (TARJETAS DE NEGOCIOS)
// ============================================


function renderizarCards() {
    const container = document.getElementById('negociosContainer');
    if (!container) return;

    container.innerHTML = negocios.map(negocio => `
        <div class="col-md-4">
            <div class="card h-100 hover-scale" onclick="abrirPaginaTienda(${negocio.id})">
                <img src="${negocio.imagen}" class="card-img-top img-responsive" alt="${negocio.nombre}" loading="lazy">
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

// ============================================
// 4. FUNCIÓN PARA ABRIR PÁGINA DE TIENDA
// ============================================

/**
 * Una tienda en una nueva pestaña
 * @param {number} id - ID del negocio
 */
function abrirPaginaTienda(id) {
    const negocio = negocios.find(n => n.id === id);
    if (negocio && negocio.pagina) {
        // Guardar datos completos del negocio en sessionStorage
        sessionStorage.setItem('tiendaActual', JSON.stringify(negocio));
        // Abrir la página en nueva pestaña
        window.open(negocio.pagina, '_blank');
    } else {
        console.error('No se encontró la página para el negocio:', id);
        mostrarAlerta('Página no disponible', 'warning');
    }
}

// ============================================
// 5. RENDERIZADO DEL RANKING
// ============================================

/**
 * Actualiza la lista de ranking en la página
 */
function actualizarRanking() {
    const listaRanking = document.getElementById('listaRanking');
    if (!listaRanking) return;

    // Ordenar de peor a mejor (menor a mayor promedio)
    const negociosOrdenados = [...negocios].sort((a, b) => a.promedio - b.promedio);

    // Generar HTML para la lista
    let html = '';
    negociosOrdenados.forEach(negocio => {
        // Generar estrellas
        const estrellas = '★'.repeat(Math.round(negocio.promedio)) + '☆'.repeat(5 - Math.round(negocio.promedio));
        
        html += `
            <li class="list-group-item d-flex justify-content-between align-items-center" onclick="abrirPaginaTienda(${negocio.id})" style="cursor: pointer;">
                <span>
                    <i class="bi bi-shop" style="color: #E67E22;"></i> 
                    ${negocio.nombre}
                    <small class="text-muted d-block">${negocio.ubicacion}</small>
                </span>
                <span class="badge rounded-pill" style="background-color: #E67E22; color: white;">
                    ${negocio.promedio.toFixed(1)} <span class="rating-star">${estrellas}</span>
                </span>
            </li>
        `;
    });

    listaRanking.innerHTML = html;
}

// ============================================
// 6. RENDERIZADO DE BARRAS DE ESTADÍSTICAS
// ============================================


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

// ============================================
// 7. MODO OSCURO
// ============================================


function initModoOscuro() {
    const darkToggle = document.getElementById('darkToggle');
    const body = document.body;

    function setDarkMode(enable) {
        if (enable) {
            body.classList.add('dark-mode');
            darkToggle.innerHTML = '<i class="bi bi-brightness-high"></i> Modo';
            localStorage.setItem('seekzyDark', 'dark');
        } else {
            body.classList.remove('dark-mode');
            darkToggle.innerHTML = '<i class="bi bi-moon-stars"></i> Modo';
            localStorage.setItem('seekzyDark', 'light');
        }
    }

    // Verificar preferencia guardada
    const modoGuardado = localStorage.getItem('seekzyDark');
    if (modoGuardado === 'dark') {
        setDarkMode(true);
    } else if (modoGuardado === 'light') {
        setDarkMode(false);
    } else {
        // Si no hay preferencia, verificar preferencia del sistema
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setDarkMode(prefersDark);
    }

    // Evento del botón
    if (darkToggle) {
        darkToggle.addEventListener('click', () => {
            setDarkMode(!body.classList.contains('dark-mode'));
        });
    }
}

// ============================================
// 8. BUSCADOR INTELIGENTE
// ============================================


function initBuscadorInteligente() {
    const inputBuscar = document.getElementById('buscadorInteligente');
    const autocompleteDiv = document.getElementById('autocompleteList');

    if (!inputBuscar || !autocompleteDiv) return;

    // Crear lista de sugerencias basada en los negocios
    const sugerencias = [
        'reparar iPhone Santo Domingo',
        'taller mecánico Santiago',
        'lavandería La Vega',
        'reparar bicicleta Punta Cana',
        'ferretería Santiago',
        'reparar nevera Santiago',
        'arreglar zapatos Bonao',
        'comprar repuestos Santo Domingo',
        ...negocios.map(n => n.nombre),
        ...negocios.map(n => n.categoria),
        ...negocios.map(n => n.ubicacion)
    ].filter((v, i, a) => a.indexOf(v) === i); 

    inputBuscar.addEventListener('input', (e) => {
        const texto = e.target.value.toLowerCase().trim();
        
        if (texto.length < 2) {
            autocompleteDiv.innerHTML = '';
            return;
        }

        // Buscar coincidencias
        const sugerenciasFiltradas = sugerencias.filter(term => 
            term.toLowerCase().includes(texto)
        ).slice(0, 5); 

        // Mostrar sugerencias
        if (sugerenciasFiltradas.length > 0) {
            autocompleteDiv.innerHTML = sugerenciasFiltradas.map(sug => `
                <div class="autocomplete-item" onclick="seleccionarSugerencia('${sug.replace(/'/g, "\\'")}')">
                    <i class="bi bi-search"></i> ${sug}
                </div>
            `).join('');
        } else {
            autocompleteDiv.innerHTML = '';
        }
    });

    // Cerrar autocompletado al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            autocompleteDiv.innerHTML = '';
        }
    });

    // Búsqueda al presionar Enter
    inputBuscar.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            buscarNegocios(inputBuscar.value);
            autocompleteDiv.innerHTML = '';
        }
    });
}

/**
 * Selecciona una sugerencia del autocompletado
 * @param {string} sugerencia 
 */
function seleccionarSugerencia(sugerencia) {
    const inputBuscar = document.getElementById('buscadorInteligente');
    if (inputBuscar) {
        inputBuscar.value = sugerencia;
        document.getElementById('autocompleteList').innerHTML = '';
        buscarNegocios(sugerencia);
    }
}

/**
 * Busca negocios relacionados con el término
 * @param {string} termino 
 */
function buscarNegocios(termino) {
    if (!termino || termino.length < 2) {
        mostrarAlerta('Por favor, escribe al menos 2 caracteres', 'warning');
        return;
    }

    // Buscar en los negocios
    const terminoLower = termino.toLowerCase();
    const resultados = negocios.filter(negocio => 
        negocio.nombre.toLowerCase().includes(terminoLower) ||
        negocio.categoria.toLowerCase().includes(terminoLower) ||
        negocio.ubicacion.toLowerCase().includes(terminoLower) ||
        negocio.descripcion.toLowerCase().includes(terminoLower)
    );

    if (resultados.length > 0) {
        const nombres = resultados.map(r => r.nombre).join(', ');
        Swal.fire({
            title: '¡Negocios encontrados!',
            html: `Encontramos ${resultados.length} negocio(s) relacionado(s) con "<strong>${termino}</strong>":<br><br>${nombres}`,
            icon: 'success',
            confirmButtonColor: '#E67E22',
            background: document.body.classList.contains('dark-mode') ? '#1e1e2a' : '#fff',
            color: document.body.classList.contains('dark-mode') ? '#fff' : '#000'
        });
    } else {
        Swal.fire({
            title: 'Sin resultados',
            html: `No encontramos negocios relacionados con "<strong>${termino}</strong>"`,
            icon: 'info',
            confirmButtonColor: '#E67E22',
            background: document.body.classList.contains('dark-mode') ? '#1e1e2a' : '#fff',
            color: document.body.classList.contains('dark-mode') ? '#fff' : '#000'
        });
    }
}

// ============================================
// 9. SISTEMA DE RESEÑAS (FORMULARIO MODAL)
// ============================================


function initFormularioReseñas() {
    const reviewForm = document.getElementById('reviewForm');
    if (!reviewForm) return;

    reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Obtener valores del formulario
        const nombreLugar = document.getElementById('lugarNombre').value;
        const valoracion = document.getElementById('reviewStars').value;
        const comentario = document.getElementById('reviewText').value;

        // Buscar el negocio por nombre
        const negocio = negocios.find(n => 
            n.nombre.toLowerCase().includes(nombreLugar.toLowerCase())
        );

        if (negocio) {
            // Agregar reseña
            agregarReseña(negocio.id, valoracion);
            
            // Mostrar confirmación
            Swal.fire({
                title: '¡Reseña enviada!',
                html: `
                    <strong>${negocio.nombre}</strong><br>
                    Calificación: ${'★'.repeat(parseInt(valoracion))}${'☆'.repeat(5 - parseInt(valoracion))}<br>
                    Comentario: "${comentario || 'Sin comentario'}"<br><br>
                    ¡Gracias por tu opinión!
                `,
                icon: 'success',
                confirmButtonColor: '#E67E22',
                background: document.body.classList.contains('dark-mode') ? '#1e1e2a' : '#fff',
                color: document.body.classList.contains('dark-mode') ? '#fff' : '#000'
            });
            
            // Cerrar modal y limpiar formulario
            const modal = bootstrap.Modal.getInstance(document.getElementById('reseñaModal'));
            if (modal) modal.hide();
            reviewForm.reset();
        } else {
            mostrarAlerta('No encontramos ese negocio. Intenta con otro nombre.', 'danger');
        }
    });
}

// ============================================
// 10. ALERTAS DINÁMICAS
// ============================================

/**
 * Muestra una alerta en la interfaz
 * @param {string} mensaje 
 * @param {string} tipo 
 */
function mostrarAlerta(mensaje, tipo = 'info') {
    const alertaDinamica = document.getElementById('alertaDinamica');
    if (!alertaDinamica) return;

    const iconos = {
        success: 'bi-check-circle-fill',
        danger: 'bi-exclamation-triangle-fill',
        warning: 'bi-exclamation-circle-fill',
        info: 'bi-info-circle-fill'
    };

    const alertaHTML = `
        <div class="alert alert-${tipo} alert-dismissible fade show" role="alert">
            <i class="bi ${iconos[tipo] || iconos.info}"></i>
            ${mensaje}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;

    alertaDinamica.innerHTML = alertaHTML;

    // Auto-cerrar después de 5 segundos
    setTimeout(() => {
        const alerta = alertaDinamica.querySelector('.alert');
        if (alerta) {
            alerta.classList.remove('show');
            setTimeout(() => {
                alertaDinamica.innerHTML = '';
            }, 150);
        }
    }, 5000);
}

/**
 * Botón de alerta
 */
function initBotonAlerta() {
    const btnMostrarAlerta = document.getElementById('btnMostrarAlerta');
    if (btnMostrarAlerta) {
        btnMostrarAlerta.addEventListener('click', () => {
            mostrarAlerta('¡Explora servicios locales! Puedes hacer clic en cualquier negocio para ver más detalles.', 'info');
        });
    }
}

// ============================================
// 11. INICIALIZAR POPOVERS DE BOOTSTRAP
// ============================================

function initPopovers() {
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.forEach(function (popoverTriggerEl) {
        new bootstrap.Popover(popoverTriggerEl);
    });
}

// ============================================
// 12. INICIALIZAR BADGES DE BÚSQUEDA
// ============================================

function initBadges() {
    const badgeMovil = document.querySelector('.badge.bg-secondary:first-child');
    const badgeTaller = document.querySelector('.badge.bg-secondary:last-child');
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

// ============================================
// 13. INICIALIZAR EFECTOS HOVER
// ============================================

function initEfectosHover() {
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

    // Botón de mailto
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

// ============================================
// 14. INICIALIZAR BOTÓN DE MODAL INFO
// ============================================

function initBotonModal() {
    const btnMostrarModal = document.getElementById('btnMostrarModal');
    if (btnMostrarModal) {
        btnMostrarModal.addEventListener('click', () => {
            const infoModal = new bootstrap.Modal(document.getElementById('infoModal'));
            infoModal.show();
        });
    }
}

// ============================================
// 15. FUNCIÓN PARA MOSTRAR VIDEO MODAL
// ============================================

function mostrarVideoModal() {
    const videoModal = new bootstrap.Modal(document.getElementById('videoModal'));
    videoModal.show();
}

// ============================================
// 16. ALERTA DE BIENVENIDA
// ============================================

function mostrarBienvenida() {
    // Verificar si ya mostramos la bienvenida
    const bienvenidaMostrada = localStorage.getItem('bienvenidaMostrada');
    
    if (!bienvenidaMostrada) {
        setTimeout(() => {
            Swal.fire({
                title: '¡Bienvenido a Seekzy!',
                text: 'Encuentra los mejores servicios en República Dominicana. Haz clic en cualquier negocio para ver más detalles.',
                icon: 'info',
                confirmButtonColor: '#E67E22',
                timer: 5000,
                timerProgressBar: true,
                background: document.body.classList.contains('dark-mode') ? '#1e1e2a' : '#fff',
                color: document.body.classList.contains('dark-mode') ? '#fff' : '#000'
            });
            localStorage.setItem('bienvenidaMostrada', 'true');
        }, 1000);
    }
}

// ============================================
// 17. INICIALIZACIÓN GENERAL
// ============================================


document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Seekzy iniciado correctamente');
    
    // Renderizar todos los elementos dinámicos
    renderizarCards();
    actualizarRanking();
    renderizarBarras();
    
    // Inicializar funcionalidades
    initModoOscuro();
    initBuscadorInteligente();
    initFormularioReseñas();
    initBotonAlerta();
    initPopovers();
    initBadges();
    initEfectosHover();
    initBotonModal();
    mostrarBienvenida();
    
    console.log('📊 Datos de negocios cargados:', negocios.length);
    console.log('🌙 Modo oscuro:', localStorage.getItem('seekzyDark') === 'dark' ? 'activado' : 'desactivado');
});

// ============================================
// 18. EXPONER FUNCIONES GLOBALES
// ============================================


window.abrirPaginaTienda = abrirPaginaTienda;
window.mostrarVideoModal = mostrarVideoModal;
window.buscarNegocios = buscarNegocios;
window.seleccionarSugerencia = seleccionarSugerencia;
window.mostrarAlerta = mostrarAlerta;

// ============================================
// 19. EXPORTACIONES (si se usa en módulos)
// ============================================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        negocios,
        calcularPromedio,
        agregarReseña,
        abrirPaginaTienda
    };
}