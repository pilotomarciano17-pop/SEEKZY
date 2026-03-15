// ============================================
// SCRIPT PRINCIPAL PARA SEEKZY HUB
// ============================================

// Inicialización cuando el DOM está listo
document.addEventListener('DOMContentLoaded', function() {
    inicializarModoOscuro();
    inicializarEfectosHover();
    inicializarBotones();
    inicializarMailtoHover();
    inicializarTooltips();
});

// ============================================
// MODO OSCURO
// ============================================
function inicializarModoOscuro() {
    const darkToggle = document.getElementById('darkToggle');
    const body = document.body;

    function setDarkMode(enable) {
        if (enable) {
            body.classList.add('dark-mode');
            darkToggle.innerHTML = '<i class="bi bi-brightness-high"></i> Modo';
            localStorage.setItem('hubDark', 'dark');
        } else {
            body.classList.remove('dark-mode');
            darkToggle.innerHTML = '<i class="bi bi-moon-stars"></i> Modo';
            localStorage.setItem('hubDark', 'light');
        }
    }

    // Verificar preferencia guardada
    const savedMode = localStorage.getItem('hubDark');
    if (savedMode === 'dark') {
        setDarkMode(true);
    } else if (savedMode === 'light') {
        setDarkMode(false);
    } else {
        // Preferencia del sistema
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setDarkMode(prefersDark);
    }

    darkToggle.addEventListener('click', () => setDarkMode(!body.classList.contains('dark-mode')));
}

// ============================================
// EFECTOS HOVER ADICIONALES
// ============================================
function inicializarEfectosHover() {
    // Efecto para el botón flotante
    const floatBtn = document.getElementById('contactFloatBtn');
    if (floatBtn) {
        floatBtn.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(10deg)';
        });
        floatBtn.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0)';
        });
    }

    // Efectos para los items de las listas en modales
    document.querySelectorAll('.modal-body ul li, .modal-body ol li').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.color = '#3498db';
            this.style.transform = 'translateX(5px)';
            this.style.transition = 'all 0.3s';
        });
        item.addEventListener('mouseleave', function() {
            this.style.color = '';
            this.style.transform = 'translateX(0)';
        });
    });
}

// ============================================
// INICIALIZAR BOTONES
// ============================================
function inicializarBotones() {
    // Botones "Leer más" en noticias
    document.querySelectorAll('.btn-outline-primary-custom').forEach(btn => {
        btn.addEventListener('click', function(e) {
            if (this.closest('.card') && !this.hasAttribute('data-bs-toggle')) {
                e.preventDefault();
                mostrarAlerta('Artículo en desarrollo');
            }
        });
    });
}

// ============================================
// EFECTO HOVER PARA BOTÓN DE MAILTO
// ============================================
function inicializarMailtoHover() {
    const mailtoBtn = document.getElementById('mailtoHubBtn');
    if (mailtoBtn) {
        const originalText = mailtoBtn.innerHTML;
        mailtoBtn.addEventListener('mouseenter', function() {
            this.innerHTML = '<i class="bi bi-envelope-fill"></i> Enviar correo ahora';
        });
        mailtoBtn.addEventListener('mouseleave', function() {
            this.innerHTML = originalText;
        });
    }
}

// ============================================
// INICIALIZAR TOOLTIPS
// ============================================
function inicializarTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

// ============================================
// FUNCIÓN PARA MOSTRAR ALERTAS PERSONALIZADAS
// ============================================
function mostrarAlerta(mensaje, tipo = 'success') {
    // Crear elemento de alerta
    const alertaDiv = document.createElement('div');
    alertaDiv.className = `alert alert-${tipo} alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3`;
    alertaDiv.style.zIndex = '9999';
    alertaDiv.style.maxWidth = '400px';
    alertaDiv.innerHTML = `
        <i class="bi ${tipo === 'success' ? 'bi-check-circle-fill' : 'bi-info-circle-fill'} me-2"></i>
        ${mensaje}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertaDiv);
    
    // Auto-cerrar después de 3 segundos
    setTimeout(() => {
        alertaDiv.classList.remove('show');
        setTimeout(() => alertaDiv.remove(), 300);
    }, 3000);
}

// ============================================
// FUNCIÓN PARA ENVIAR CONTACTO
// ============================================
function enviarContacto() {
    const nombre = document.getElementById('contactName')?.value;
    const email = document.getElementById('contactEmail')?.value;
    const mensaje = document.getElementById('contactMessage')?.value;
    
    if (!nombre || !email || !mensaje) {
        mostrarAlerta('Por favor completa todos los campos', 'warning');
        return;
    }
    
    mostrarAlerta('¡Mensaje enviado! Te contactaremos pronto', 'success');
    
    // Limpiar formulario
    document.getElementById('contactForm')?.reset();
    
    // Cerrar modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('contactModal'));
    if (modal) modal.hide();
}

// ============================================
// FUNCIÓN PARA MOSTRAR GESTIÓN DE COOKIES
// ============================================
function mostrarGestionCookies() {
    const cookiesSection = document.querySelector('section.mb-5 .card.bg-light');
    if (cookiesSection) {
        cookiesSection.scrollIntoView({ behavior: 'smooth' });
        cookiesSection.style.backgroundColor = '#fff3cd';
        setTimeout(() => {
            cookiesSection.style.backgroundColor = '';
        }, 1000);
    }
    mostrarAlerta('Configura tus preferencias de cookies', 'info');
}

// ============================================
// FUNCIÓN PARA COMPARTIR EN REDES SOCIALES
// ============================================
function compartirRedSocial(red) {
    const url = encodeURIComponent(window.location.href);
    const titulo = encodeURIComponent('Seekzy Hub - Centro de Recursos');
    
    let shareUrl = '';
    
    switch(red) {
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${titulo}`;
            break;
        case 'linkedin':
            shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
            break;
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
            break;
    }
    
    if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
    }
}

// ============================================
// EXPONER FUNCIONES GLOBALMENTE
// ============================================
window.mostrarAlerta = mostrarAlerta;
window.enviarContacto = enviarContacto;
window.mostrarGestionCookies = mostrarGestionCookies;
window.compartirRedSocial = compartirRedSocial;