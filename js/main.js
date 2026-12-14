/* ==========================================================================
   CocinasCanarias — Interactive UI, Marketplace Demo & Form Handling
   ========================================================================== */

(function () {
  'use strict';

  // Configuración centralizada de contacto (actualizar con datos reales antes de publicar)
  const CONTACT_CONFIG = {
    email: 'contacto@cocinascanarias.es',
    whatsappNumber: '34600000000', // Formato internacional sin '+' ni espacios
  };

  // Encargos de demostración para ilustrar el funcionamiento del Marketplace
  const SAMPLE_JOBS = [
    {
      id: 'CC-GC-104',
      island: 'Gran Canaria',
      municipality: 'Las Palmas de GC (Mesa y López)',
      specialty: 'isla',
      specialtyLabel: 'Cocina con isla y columnas',
      title: 'Montaje cocina en L con isla central y 3 columnas',
      dateWindow: 'Ventana estimada: 2 días · Inicio próximo lunes',
      duration: '2 jornadas',
      status: 'Ejemplo abierto',
      description:
        'Vivienda reformada en quinta planta con ascensor montacargas. Mobiliario lacado sin tirador (perfil gola) e isla con placa de extracción integrada.',
      specs: [
        'Ubicación: Las Palmas de Gran Canaria (Zona Mesa y López)',
        'Módulos: 11 bajos, 4 columnas, isla de 2,40 m',
        'Encimera: Porcelánico (recepción y ajuste tras plantilla)',
        'Requisitos: Nivelación láser, PRL vigente y seguro RC',
        'Seguimiento: Validación previa de tomas completada ✓',
      ],
    },
    {
      id: 'CC-TF-218',
      island: 'Tenerife',
      municipality: 'Costa Adeje',
      specialty: 'completa',
      specialtyLabel: 'Cocina completa + electrodomésticos',
      title: 'Instalación completa de cocina en villa residencial',
      dateWindow: 'Ventana estimada: 2-3 días · Planos disponibles',
      duration: '2–3 jornadas',
      status: 'Ejemplo abierto',
      description:
        'Proyecto para estudio de interiorismo en el sur de Tenerife. Incluye integración total de frigorífico panelado, lavavajillas y vinoteca.',
      specs: [
        'Ubicación: Costa Adeje, Tenerife Sur',
        'Módulos: 14 muebles + panelados laterales a medida',
        'Electrodomésticos: 5 integrables (con conexión incluida)',
        'Requisitos: Experiencia demostrable en panelado integrable',
        'Seguimiento: Coordinador técnico asignado en obra ✓',
      ],
    },
    {
      id: 'CC-LZ-079',
      island: 'Lanzarote',
      municipality: 'Playa Blanca (Yaiza)',
      specialty: 'medida',
      specialtyLabel: 'Mobiliario a medida / reforma',
      title: 'Cocina lineal en apartamento turístico + remates',
      dateWindow: 'Ventana estimada: 1,5 días · Acceso directo',
      duration: '1–2 jornadas',
      status: 'Ejemplo abierto',
      description:
        'Sustitución completa de cocina en planta baja con terraza. Se requiere ajuste de regletas a pared irregular y corte limpio de zócalo hidrófugo.',
      specs: [
        'Ubicación: Playa Blanca, Lanzarote',
        'Módulos: Lineal de 3,80 m con altos hasta techo',
        'Encimera: Compacto HPL con copete sellado',
        'Requisitos: Herramienta de corte preciso y aspiración',
        'Seguimiento: Acta digital de entrega al finalizar ✓',
      ],
    },
    {
      id: 'CC-FV-042',
      island: 'Fuerteventura',
      municipality: 'Corralejo (La Oliva)',
      specialty: 'completa',
      specialtyLabel: 'Cocina completa + electrodomésticos',
      title: 'Montaje de 2 cocinas iguales en promoción residencial',
      dateWindow: 'Ventana estimada: 3 días · Entrega en obra',
      duration: '3 jornadas',
      status: 'Ejemplo abierto',
      description:
        'Obra nueva con dos viviendas contiguas ya descargadas en planta. Ideal para equipo de dos instaladores autónomos en Fuerteventura Norte.',
      specs: [
        'Ubicación: Corralejo, Fuerteventura',
        'Alcance: 2 cocinas en paralelo de gama media-alta',
        'Equipo sugerido: Pareja de instaladores acreditados',
        'Requisitos: Alta RETA, PRL 20h y herramientas completas',
        'Seguimiento: Auditoría pre-instalación aprobada ✓',
      ],
    },
    {
      id: 'CC-GC-119',
      island: 'Gran Canaria',
      municipality: 'San Bartolomé de Tirajana (Meloneras)',
      specialty: 'isla',
      specialtyLabel: 'Cocina con isla y columnas',
      title: 'Cocina abierta con península y vitrinas iluminadas',
      dateWindow: 'Ventana estimada: 2 días · Fecha flexible',
      duration: '2 jornadas',
      status: 'Ejemplo abierto',
      description:
        'Instalación de cocina de diseño con iluminación LED empotrada en vitrinas, cajones interiores y muebles altos abatibles.',
      specs: [
        'Ubicación: Meloneras, Gran Canaria',
        'Módulos: Península + frente de columnas ocultas',
        'Iluminación: Tiras LED 24V integradas en casco',
        'Requisitos: Certificación CocinasCanarias Módulo 2',
        'Seguimiento: Soporte técnico remoto en directo ✓',
      ],
    },
    {
      id: 'CC-LP-031',
      island: 'Otras islas',
      municipality: 'Los Llanos de Aridane (La Palma)',
      specialty: 'medida',
      specialtyLabel: 'Mobiliario a medida / reforma',
      title: 'Cocina en U con despensero extraíble y esquinero',
      dateWindow: 'Ventana estimada: 2 días · Material en isla',
      duration: '2 jornadas',
      status: 'Ejemplo abierto',
      description:
        'Vivienda unifamiliar con acceso en planta calle. Incluye herrajes extraíbles de rincón ciego, columna despensero y campana integrada en mueble alto.',
      specs: [
        'Ubicación: Los Llanos de Aridane, La Palma',
        'Módulos: Distribución en U de 10 módulos',
        'Herrajes: Extraíbles de alta carga y cierre amortiguado',
        'Requisitos: Autónomo local o ruta coordinada',
        'Seguimiento: Revisión de planos confirmada ✓',
      ],
    },
  ];

  /* ------------------------------------------------------------------------
     1. Año actual & Header scroll shadow + Mobile Menu
  ------------------------------------------------------------------------- */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const header = document.getElementById('site-header');
  window.addEventListener(
    'scroll',
    function () {
      if (!header) return;
      header.classList.toggle('scrolled', window.scrollY > 12);
    },
    { passive: true }
  );

  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', function () {
      const isOpen = mobileDrawer.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileDrawer.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Marketplace Demo Filter & Job Modal
  ------------------------------------------------------------------------- */
  const jobsGrid = document.getElementById('jobs-grid');
  const islandFilterBtns = document.querySelectorAll('.filter-pill[data-island]');
  const specialtySelect = document.getElementById('specialty-filter');

  const modalBackdrop = document.getElementById('job-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalDismissBtn = document.getElementById('modal-dismiss-btn');
  const modalApplyBtn = document.getElementById('modal-apply-btn');
  const modalIsland = document.getElementById('modal-island');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalSpecs = document.getElementById('modal-specs');

  let activeIsland = 'todas';
  let activeSpecialty = 'todas';

  function openJobModal(job) {
    if (!modalBackdrop || !modalTitle || !modalDesc || !modalSpecs || !modalIsland) return;
    modalIsland.textContent = job.island + ' · ' + job.id;
    modalTitle.textContent = job.title;
    modalDesc.textContent = job.description;
    modalSpecs.innerHTML = '';
    job.specs.forEach(function (spec) {
      const li = document.createElement('li');
      li.textContent = '• ' + spec;
      modalSpecs.appendChild(li);
    });
    modalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeJobModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderJobs() {
    if (!jobsGrid) return;
    const filtered = SAMPLE_JOBS.filter(function (job) {
      const matchesIsland = activeIsland === 'todas' || job.island === activeIsland;
      const matchesSpecialty = activeSpecialty === 'todas' || job.specialty === activeSpecialty;
      return matchesIsland && matchesSpecialty;
    });

    jobsGrid.innerHTML = '';

    if (filtered.length === 0) {
      const emptyBox = document.createElement('div');
      emptyBox.style.gridColumn = '1 / -1';
      emptyBox.style.textAlign = 'center';
      emptyBox.style.padding = '36px 16px';
      emptyBox.style.color = 'var(--text-secondary)';
      emptyBox.innerHTML =
        '<p style="font-weight:600; color:var(--text-primary); margin-bottom:8px;">No hay encargos modelo con esa combinación exacta.</p>' +
        '<p>Prueba otra especialidad o selecciona "Todas las islas" para ver más ejemplos.</p>';
      jobsGrid.appendChild(emptyBox);
      return;
    }

    filtered.forEach(function (job) {
      const card = document.createElement('article');
      card.className = 'job-card';

      card.innerHTML =
        '<div class="job-top">' +
        '  <span class="job-island"></span>' +
        '  <span class="job-status"></span>' +
        '</div>' +
        '<h4></h4>' +
        '<div class="job-meta">' +
        '  <span class="job-muni"></span>' +
        '  <span class="job-spec"></span>' +
        '  <span class="job-win"></span>' +
        '</div>' +
        '<div class="job-footer">' +
        '  <span class="job-duration"></span>' +
        '  <button type="button" class="btn btn-outline-blue btn-sm">Ver ficha técnica</button>' +
        '</div>';

      card.querySelector('.job-island').textContent = job.island;
      card.querySelector('.job-status').textContent = job.status;
      card.querySelector('h4').textContent = job.title;
      card.querySelector('.job-muni').textContent = '📍 ' + job.municipality;
      card.querySelector('.job-spec').textContent = '🛠️ ' + job.specialtyLabel;
      card.querySelector('.job-win').textContent = '🗓️ ' + job.dateWindow;
      card.querySelector('.job-duration').textContent = job.duration;

      card.querySelector('button').addEventListener('click', function () {
        openJobModal(job);
      });

      jobsGrid.appendChild(card);
    });
  }

  islandFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      islandFilterBtns.forEach(function (b) {
        b.classList.remove('active');
      });
      btn.classList.add('active');
      activeIsland = btn.getAttribute('data-island') || 'todas';
      renderJobs();
    });
  });

  if (specialtySelect) {
    specialtySelect.addEventListener('change', function () {
      activeSpecialty = specialtySelect.value;
      renderJobs();
    });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeJobModal);
  if (modalDismissBtn) modalDismissBtn.addEventListener('click', closeJobModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', function (e) {
      if (e.target === modalBackdrop) closeJobModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeJobModal();
  });

  if (modalApplyBtn) {
    modalApplyBtn.addEventListener('click', function () {
      closeJobModal();
      setActiveRole('Instalador autónomo');
    });
  }

  renderJobs();

  /* ------------------------------------------------------------------------
     3. Tabs: Formación vs Seguimiento Técnico
  ------------------------------------------------------------------------- */
  const tabBtns = document.querySelectorAll('.tab-btn[data-tab]');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetId = btn.getAttribute('data-tab');
      tabBtns.forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach(function (panel) {
        panel.classList.remove('active');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.add('active');
    });
  });

  /* ------------------------------------------------------------------------
     4. Role Selector & Static Form Handling (WhatsApp + Mailto)
  ------------------------------------------------------------------------- */
  const roleButtons = document.querySelectorAll('.role-option[data-role]');
  const selectedRoleInput = document.getElementById('selected-role');

  function setActiveRole(roleName) {
    if (!selectedRoleInput) return;
    selectedRoleInput.value = roleName;
    roleButtons.forEach(function (btn) {
      const isMatch = btn.getAttribute('data-role') === roleName;
      btn.classList.toggle('active', isMatch);
    });
  }

  roleButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setActiveRole(btn.getAttribute('data-role') || 'Tienda / Empresa');
    });
  });

  document.querySelectorAll('[data-preset-role]').forEach(function (link) {
    link.addEventListener('click', function () {
      const role = link.getAttribute('data-preset-role');
      if (role) setActiveRole(role);
    });
  });

  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');
  const feedbackSummary = document.getElementById('feedback-summary');
  const feedbackWhatsapp = document.getElementById('feedback-whatsapp');
  const feedbackMailto = document.getElementById('feedback-mailto');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      const perfil = selectedRoleInput ? selectedRoleInput.value : 'Consulta';
      const nombre = document.getElementById('nombre').value.trim();
      const telefono = document.getElementById('telefono').value.trim();
      const email = document.getElementById('email').value.trim();
      const isla = document.getElementById('isla').value.trim();
      const mensaje = document.getElementById('mensaje').value.trim();

      const structuredText =
        'Hola CocinasCanarias,\n' +
        'Perfil: ' + perfil + '\n' +
        'Nombre / Empresa: ' + nombre + '\n' +
        'Teléfono: ' + telefono + '\n' +
        'Email: ' + email + '\n' +
        'Isla: ' + isla + '\n' +
        'Detalle: ' + mensaje;

      const waUrl =
        'https://wa.me/' +
        CONTACT_CONFIG.whatsappNumber +
        '?text=' +
        encodeURIComponent(structuredText);

      const mailtoSubject = '[CocinasCanarias] Solicitud - ' + perfil + ' (' + isla + ')';
      const mailtoUrl =
        'mailto:' +
        CONTACT_CONFIG.email +
        '?subject=' +
        encodeURIComponent(mailtoSubject) +
        '&body=' +
        encodeURIComponent(structuredText);

      if (feedbackSummary) {
        feedbackSummary.textContent =
          'Hemos preparado tu ficha para "' +
          perfil +
          '" en ' +
          isla +
          '. Elige si deseas enviarla ahora mismo por correo electrónico o WhatsApp:';
      }
      if (feedbackWhatsapp) feedbackWhatsapp.setAttribute('href', waUrl);
      if (feedbackMailto) feedbackMailto.setAttribute('href', mailtoUrl);
      if (formFeedback) {
        formFeedback.classList.add('visible');
        formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }
})();
