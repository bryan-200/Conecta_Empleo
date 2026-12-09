"use strict";

/* ==========================================================================
   NAVEGACIÓN ENTRE LOS 3 SEGMENTOS CON RETROALIMENTACIÓN ACCESIBLE
   ========================================================================== */
const navButtons = document.querySelectorAll(".nav-btn");
const segmentViews = document.querySelectorAll(".segment-view");
const globalStatus = document.getElementById("global-status");

const segmentTitles = {
  "segmento-1": "Segmento 1 (Estudiantes y Recién Egresados)",
  "segmento-2": "Segmento 2 (Profesionales con Experiencia)",
  "segmento-3": "Segmento 3 (Reconversión Laboral)"
};

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.dataset.target;

    navButtons.forEach((b) => {
      const isSelected = b === btn;
      b.classList.toggle("active", isSelected);
      b.setAttribute("aria-pressed", String(isSelected));
    });

    segmentViews.forEach((section) => {
      const show = section.id === targetId;
      section.hidden = !show;
      section.classList.toggle("active", show);
    });

    globalStatus.innerHTML = `Vista activa: <strong>${segmentTitles[targetId]}</strong>.`;
  });
});

/* ==========================================================================
   SEGMENTO 1: EXPLORADOR DE VACANTES + CHECKLIST + LENGUAJE CLARO
   ========================================================================== */
const vacantesS1 = [
  {
    id: "v1",
    titulo: "Practicante Preprofesional UX/UI",
    tituloClaro: "Apoyo en Diseño de Pantallas y Aplicaciones",
    empresa: "FinTech Andina",
    modalidad: "Híbrido",
    salario: 1400,
    cierre: "15 Dic 2026",
    razonIA: "Coincide con tu carrera de Ingeniería y supera tu salario mínimo.",
    requisitos: [
      "Estar cursando 7mo ciclo o superior",
      "Portafolio básico en Figma (3 pantallas)",
      "Disponibilidad de 30 horas semanales"
    ]
  },
  {
    id: "v2",
    titulo: "Trainee Analista QA & Testing",
    tituloClaro: "Pruebas de Calidad de Software (Sin experiencia previa)",
    empresa: "SoftPeru Solutions",
    modalidad: "Remoto",
    salario: 1600,
    cierre: "18 Dic 2026",
    razonIA: "100% remoto y acepta recién egresados sin experiencia previa.",
    requisitos: [
      "Conocimientos básicos de HTML y pruebas funcionales",
      "Residir en Perú",
      "Disponibilidad inmediata"
    ]
  },
  {
    id: "v3",
    titulo: "Asistente de Soporte TI Nivel 1",
    tituloClaro: "Ayuda Técnica a Usuarios de Computadoras",
    empresa: "EduRed Campus",
    modalidad: "Presencial",
    salario: 1300,
    cierre: "20 Dic 2026",
    razonIA: "Horario compatible con clases nocturnas.",
    requisitos: [
      "Manejo de redes básicas y Windows/Linux",
      "Certificado de estudios vigente"
    ]
  }
];

let vacanteSeleccionadaS1 = null;
const guardadosS1 = new Set();

function renderVacantesS1() {
  const query = document.getElementById("s1-query").value.trim().toLowerCase();
  const mod = document.getElementById("s1-modalidad").value;
  const minSal = Number(document.getElementById("s1-salario").value) || 0;
  const lenguajeClaro = document.getElementById("toggle-lenguaje-claro-s1").checked;
  const container = document.getElementById("s1-vacantes-list");

  const filtradas = vacantesS1.filter((v) => {
    const matchText =
      v.titulo.toLowerCase().includes(query) ||
      v.tituloClaro.toLowerCase().includes(query) ||
      v.empresa.toLowerCase().includes(query);
    const matchMod = mod === "todos" || v.modalidad === mod;
    const matchSal = v.salario >= minSal;
    return matchText && matchMod && matchSal;
  });

  if (filtradas.length === 0) {
    container.innerHTML = `<p class="empty-msg">No hay ofertas con esos filtros. Reduce el salario mínimo o cambia la modalidad.</p>`;
    return;
  }

  container.innerHTML = filtradas
    .map(
      (v) => `
      <article class="vacante-item">
        <div class="vacante-top">
          <div>
            <h3>${lenguajeClaro ? v.tituloClaro : v.titulo}</h3>
            <p class="helper-text">${v.empresa} · ${v.modalidad} · <strong>S/ ${v.salario}</strong> · Cierre: ${v.cierre}</p>
          </div>
        </div>
        <div class="ai-why-box">
          <strong>Por qué la IA lo sugiere:</strong> ${v.razonIA}
        </div>
        <div class="vacante-actions">
          <button type="button" class="btn btn-accent" onclick="seleccionarVacanteS1('${v.id}')">
            Verificar requisitos
          </button>
          <button type="button" class="btn btn-outline-dark" onclick="guardarRecordatorioS1('${v.id}')">
            Guardar fecha límite
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

window.seleccionarVacanteS1 = function (id) {
  vacanteSeleccionadaS1 = vacantesS1.find((v) => v.id === id);
  if (!vacanteSeleccionadaS1) return;

  document.getElementById("s1-checklist-titulo").textContent =
    `Marca los requisitos indispensables de "${vacanteSeleccionadaS1.titulo}":`;

  const form = document.getElementById("s1-checklist-form");
  form.innerHTML = vacanteSeleccionadaS1.requisitos
    .map(
      (req, i) => `
      <label class="check-item">
        <input type="checkbox" class="s1-req-check" data-idx="${i}" />
        <span>${req}</span>
      </label>
    `
    )
    .join("");

  const btnConfirmar = document.getElementById("btn-confirmar-postulacion-s1");
  btnConfirmar.disabled = true;

  form.querySelectorAll(".s1-req-check").forEach((chk) => {
    chk.addEventListener("change", () => {
      const allChecked = Array.from(form.querySelectorAll(".s1-req-check")).every((c) => c.checked);
      btnConfirmar.disabled = !allChecked;
    });
  });

  globalStatus.textContent = `Checklist cargado para ${vacanteSeleccionadaS1.titulo}. Confirma todos los requisitos para habilitar el envío.`;
};

window.guardarRecordatorioS1 = function (id) {
  const vac = vacantesS1.find((v) => v.id === id);
  if (!vac) return;
  guardadosS1.add(`${vac.titulo} (${vac.empresa}) — Cierre: ${vac.cierre}`);
  const list = document.getElementById("s1-guardados-list");
  list.innerHTML = Array.from(guardadosS1)
    .map((item) => `<li>${item}</li>`)
    .join("");
  globalStatus.textContent = `Recordatorio guardado: ${vac.titulo} vence el ${vac.cierre}.`;
};

document.getElementById("form-s1").addEventListener("submit", (e) => {
  e.preventDefault();
  const salInput = document.getElementById("s1-salario");
  const salErr = document.getElementById("s1-salario-err");
  if (Number(salInput.value) < 0) {
    salInput.setAttribute("aria-invalid", "true");
    salErr.textContent = "Ingresa un monto igual o mayor a 0 soles.";
    return;
  }
  salInput.setAttribute("aria-invalid", "false");
  salErr.textContent = "";
  renderVacantesS1();
  globalStatus.textContent = "Lista de oportunidades actualizada según tus filtros editables.";
});

document.getElementById("toggle-lenguaje-claro-s1").addEventListener("change", () => {
  renderVacantesS1();
  globalStatus.textContent = "Modo de lectura actualizado.";
});

document.getElementById("btn-confirmar-postulacion-s1").addEventListener("click", () => {
  if (!vacanteSeleccionadaS1) return;
  globalStatus.innerHTML = `<strong>Postulación registrada con éxito:</strong> ${vacanteSeleccionadaS1.titulo} en ${vacanteSeleccionadaS1.empresa}. Recibirás confirmación única sin duplicados.`;
});

/* ==========================================================================
   SEGMENTO 2: PERFIL + OJO OCULTAR + POSTULACIONES + EMPRESAS + COMPARATIVO
   ========================================================================== */
const postulacionesS2 = [
  {
    puesto: "Senior UX Designer — TechBank Perú",
    inicio: "01 Dic 2026 (hace 8 días)",
    estado: "En revisión",
    clase: "status-revision",
    detalle: "Portafolio revisado por líder de diseño; entrevista técnica próxima."
  },
  {
    puesto: "Product Designer Lead — RetailNova Latam",
    inicio: "24 Nov 2026 (hace 15 días)",
    estado: "Revisado",
    clase: "status-revisado",
    detalle: "CV y prueba técnica aprobadas. En etapa de oferta económica."
  },
  {
    puesto: "UX Researcher Senior — CloudSalud Global",
    inicio: "07 Dic 2026 (hace 2 días)",
    estado: "Pendiente",
    clase: "status-pendiente",
    detalle: "Postulación recibida correctamente. Aún sin apertura por reclutador."
  }
];

const empresasAccesoS2 = [
  { nombre: "TechBank Perú", permiso: true },
  { nombre: "RetailNova Latam", permiso: true },
  { nombre: "CloudSalud Global", permiso: true },
  { nombre: "Consultora Global Talent", permiso: false }
];

let perfilOculto = false;

function renderSegmento2() {
  // 1. Tabla de estado de postulaciones
  const tbodyPost = document.getElementById("s2-postulaciones-body");
  tbodyPost.innerHTML = postulacionesS2
    .map(
      (p) => `
      <tr>
        <td><strong>${p.puesto}</strong></td>
        <td>${p.inicio}</td>
        <td><span class="status-pill ${p.clase}">${p.estado}</span></td>
        <td>${p.detalle}</td>
      </tr>
    `
    )
    .join("");

  // 2. Empresas que pueden ver su perfil
  const ulEmp = document.getElementById("s2-empresas-list");
  ulEmp.innerHTML = empresasAccesoS2
    .map(
      (emp, idx) => `
      <li class="company-access-item">
        <div>
          <strong>${emp.nombre}</strong>
          <div class="helper-text" style="margin:0;">
            ${perfilOculto ? "Bloqueado (Perfil global oculto)" : emp.permiso ? "Puede ver CV y contacto" : "Acceso revocado por ti"}
          </div>
        </div>
        <button type="button" class="btn btn-outline-dark" onclick="toggleEmpresaAcceso(${idx})" ${perfilOculto ? "disabled" : ""}>
          ${emp.permiso && !perfilOculto ? "Revocar" : "Permitir"}
        </button>
      </li>
    `
    )
    .join("");
}

window.toggleEmpresaAcceso = function (idx) {
  empresasAccesoS2[idx].permiso = !empresasAccesoS2[idx].permiso;
  renderSegmento2();
  globalStatus.textContent = `Permiso de privacidad actualizado para ${empresasAccesoS2[idx].nombre}.`;
};

// Botón del ojo debajo del perfil para ocultar/mostrar perfil
document.getElementById("btn-toggle-perfil").addEventListener("click", () => {
  perfilOculto = !perfilOculto;
  const btn = document.getElementById("btn-toggle-perfil");
  const text = document.getElementById("text-toggle-perfil");
  const badge = document.getElementById("s2-visibilidad-badge");
  const details = document.getElementById("s2-perfil-detalles");
  const icon = document.getElementById("icon-eye");

  btn.setAttribute("aria-pressed", String(perfilOculto));
  details.classList.toggle("is-hidden-profile", perfilOculto);

  if (perfilOculto) {
    text.textContent = "Mostrar mi perfil nuevamente";
    badge.textContent = "Perfil Oculto";
    badge.className = "status-pill status-oculto";
    icon.innerHTML = `<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>`;
    globalStatus.textContent = "Privacidad activada: Tu perfil está oculto para todas las empresas.";
  } else {
    text.textContent = "Ocultar mi perfil a empresas";
    badge.textContent = "Perfil Visible";
    badge.className = "status-pill status-publico";
    icon.innerHTML = `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>`;
    globalStatus.textContent = "Tu perfil vuelve a estar visible según tus permisos por empresa.";
  }

  renderSegmento2();
});

// Cuadro comparativo de ofertas laborales (al final de Segmento 2)
const ofertasComparativo = [
  {
    nombre: "Oferta A: TechBank Perú",
    remuneracion: "S/ 7,800 + bono anual",
    modalidad: "Híbrido (2 días oficina)",
    ubicacion: "San Isidro, Lima",
    beneficios: "EPS 100%, horario flexible, capacitación",
    crecimiento: "Línea a Design Manager en 18 meses"
  },
  {
    nombre: "Oferta B: RetailNova Latam",
    remuneracion: "S/ 8,400 netos",
    modalidad: "Remoto 100%",
    ubicacion: "Remoto (Perú / Latam)",
    beneficios: "Bono conectividad, 20 días vacaciones",
    crecimiento: "Liderazgo regional de producto"
  },
  {
    nombre: "Oferta C: CloudSalud Global",
    remuneracion: "S/ 7,200 + utilidades",
    modalidad: "Híbrido (3 días oficina)",
    ubicacion: "Miraflores, Lima",
    beneficios: "Seguro familiar, viernes corto",
    crecimiento: "Especialización en UX Accesible"
  }
];

function renderComparativoS2() {
  document.getElementById("comp-col-1").textContent = ofertasComparativo[0].nombre;
  document.getElementById("comp-col-2").textContent = ofertasComparativo[1].nombre;
  document.getElementById("comp-col-3").textContent = ofertasComparativo[2].nombre;

  const filas = [
    { label: "Remuneración", key: "remuneracion" },
    { label: "Modalidad de trabajo", key: "modalidad" },
    { label: "Ubicación", key: "ubicacion" },
    { label: "Beneficios", key: "beneficios" },
    { label: "Crecimiento profesional", key: "crecimiento" }
  ];

  document.getElementById("s2-comparativo-body").innerHTML = filas
    .map(
      (f) => `
      <tr>
        <td><strong>${f.label}</strong></td>
        <td>${ofertasComparativo[0][f.key]}</td>
        <td>${ofertasComparativo[1][f.key]}</td>
        <td>${ofertasComparativo[2][f.key]}</td>
      </tr>
    `
    )
    .join("");
}

// Formulario rápido debajo del perfil para buscar puesto y actualizar comparador
document.getElementById("form-s2-rapido").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("s2-puesto-input");
  const err = document.getElementById("s2-busqueda-err");
  const valor = input.value.trim();

  if (valor.length < 3) {
    input.setAttribute("aria-invalid", "true");
    err.textContent = "Escribe al menos 3 caracteres para buscar un puesto (ej. UX Lead).";
    input.focus();
    return;
  }

  input.setAttribute("aria-invalid", "false");
  err.textContent = "";

  const mod = document.getElementById("s2-filtro-mod").value;
  ofertasComparativo[2] = {
    nombre: `Nueva: ${valor} (InnovaCorp)`,
    remuneracion: "S/ 8,100 + bono desempeño",
    modalidad: mod === "Todos" ? "Híbrido (2 días)" : mod,
    ubicacion: "Lima / Remoto",
    beneficios: "EPS cubierta + certificación internacional",
    crecimiento: "Ruta rápida a Principal Designer"
  };

  renderComparativoS2();
  globalStatus.textContent = `Se añadió "${valor}" en la columna 3 del cuadro comparativo inferior.`;
});

/* ==========================================================================
   SEGMENTO 3: HABILIDADES + SECTORES + GUÍA ANTES/DESPUÉS + TRADUCTOR TÉCNICO
   ========================================================================== */
const sectoresData = [
  {
    nombre: "Analítica de Datos",
    compatibilidad: "75% compatible con tu experiencia",
    requeridas: ["Excel Avanzado (Ya la tienes)", "SQL Básico (Por aprender)", "Power BI / Dashboards (Por aprender)"]
  },
  {
    nombre: "Diseño UX/UI",
    compatibilidad: "70% compatible con tu experiencia",
    requeridas: ["Atención al Cliente (Ya la tienes)", "Comunicación Efectiva (Ya la tienes)", "Prototipado en Figma (Por aprender)"]
  },
  {
    nombre: "E-Commerce y Operaciones",
    compatibilidad: "85% compatible con tu experiencia",
    requeridas: ["Gestión de Inventarios (Ya la tienes)", "Excel Avanzado (Ya la tienes)", "Gestión de CRM y KPIs (Por aprender)"]
  }
];

function renderSectoresS3() {
  document.getElementById("s3-sectores-grid").innerHTML = sectoresData
    .map(
      (s) => `
      <div class="sector-card">
        <h3>${s.nombre}</h3>
        <span class="pill-info">${s.compatibilidad}</span>
        <ul>
          ${s.requeridas.map((r) => `<li>${r}</li>`).join("")}
        </ul>
      </div>
    `
    )
    .join("");
}

document.getElementById("form-s3-comparar").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("s3-sector-input");
  const err = document.getElementById("s3-sector-err");
  const sector = input.value.trim();

  if (!sector) {
    input.setAttribute("aria-invalid", "true");
    err.textContent = "Por favor escribe o elige un sector para comparar tus habilidades.";
    input.focus();
    return;
  }

  input.setAttribute("aria-invalid", "false");
  err.textContent = "";

  const resBox = document.getElementById("s3-comparacion-resultado");
  resBox.innerHTML = `
    <strong>Resultado IA para "${sector}":</strong><br/>
    • <strong>Habilidades transferibles que ya posees:</strong> Excel Avanzado, Comunicación Efectiva y Gestión de Inventarios.<br/>
    • <strong>Brecha detectada (2 competencias):</strong> Herramientas digitales específicas del sector y métricas KPI.<br/>
    • <strong>Recomendación:</strong> Inicia con la guía correspondiente en el módulo inferior.
  `;
  globalStatus.textContent = `Comparación completada entre tus habilidades actuales y el sector ${sector}.`;
});

// Módulo de Guía de Conocimiento + Botones Antes y Después
const guiasPasos = {
  datos: [
    {
      titulo: "Paso 1: Limpieza y estructuración de tablas",
      texto: "Usa tus conocimientos de Excel para organizar datos sin errores antes de analizarlos."
    },
    {
      titulo: "Paso 2: Consultas básicas con SQL",
      texto: "Aprende a filtrar y cruzar grandes volúmenes de información con 5 comandos esenciales."
    },
    {
      titulo: "Paso 3: Creación de tableros visuales (Power BI)",
      texto: "Construye un portafolio con 2 reportes interactivos listos para mostrar en entrevistas."
    }
  ],
  ux: [
    {
      titulo: "Paso 1: Entrevistas y empatía con usuarios",
      texto: "Transforma tu experiencia en atención al cliente en mapas de empatía y hallazgos reales."
    },
    {
      titulo: "Paso 2: Arquitectura de información y bocetos",
      texto: "Organiza pantallas claras y accesibles antes de pasar a herramientas digitales."
    },
    {
      titulo: "Paso 3: Prototipado interactivo en Figma",
      texto: "Diseña flujos navegables aplicando contraste accesible y jerarquía visual."
    }
  ],
  ecommerce: [
    {
      titulo: "Paso 1: Digitalización de catálogos e inventarios",
      texto: "Conecta tu dominio de inventarios físicos con plataformas de venta online."
    },
    {
      titulo: "Paso 2: Seguimiento de pedidos y experiencia postventa",
      texto: "Optimiza tiempos de entrega y métricas de satisfacción del comprador digital."
    },
    {
      titulo: "Paso 3: Análisis de conversión y métricas KPI",
      texto: "Identifica qué productos tienen mayor rotación y mejora la presentación de ofertas."
    }
  ]
};

let guiaActiva = "datos";
let pasoActualIdx = 0;

function actualizarPasoGuia() {
  const pasos = guiasPasos[guiaActiva];
  const paso = pasos[pasoActualIdx];

  document.getElementById("s3-paso-contador").textContent = `Paso ${pasoActualIdx + 1} de ${pasos.length}`;
  document.getElementById("s3-paso-titulo").textContent = paso.titulo;
  document.getElementById("s3-paso-texto").textContent = paso.texto;

  document.getElementById("btn-guia-antes").disabled = pasoActualIdx === 0;
  document.getElementById("btn-guia-despues").disabled = pasoActualIdx === pasos.length - 1;
}

document.querySelectorAll('input[name="guia-inicial"]').forEach((radio) => {
  radio.addEventListener("change", (e) => {
    guiaActiva = e.target.value;
    pasoActualIdx = 0;
    actualizarPasoGuia();
    globalStatus.textContent = `Has seleccionado iniciar con la ruta de ${guiaActiva.toUpperCase()}.`;
  });
});

document.getElementById("btn-guia-antes").addEventListener("click", () => {
  if (pasoActualIdx > 0) {
    pasoActualIdx--;
    actualizarPasoGuia();
  }
});

document.getElementById("btn-guia-despues").addEventListener("click", () => {
  if (pasoActualIdx < guiasPasos[guiaActiva].length - 1) {
    pasoActualIdx++;
    actualizarPasoGuia();
  }
});

// Traductor Técnico con IA + Pregunta "¿Quieres saber más?" + Puestos relacionados
const diccionarioTecnico = {
  kpi: {
    significado: "KPI (Indicador Clave de Rendimiento): Es una medida numérica que sirve para saber si un objetivo de trabajo se está cumpliendo (por ejemplo, ventas por mes o tiempo de atención).",
    puestos: ["Analista de Operaciones E-Commerce", "Especialista de Inteligencia Comercial", "Coordinador de Procesos"]
  },
  scrum: {
    significado: "Scrum: Es una forma de trabajar en equipo organizando las tareas en bloques cortos de 1 a 2 semanas (llamados sprints) para entregar avances rápidos.",
    puestos: ["Analista Funcional TI", "Product Owner Junior", "Diseñador UX/UI en Células Ágiles"]
  },
  sql: {
    significado: "SQL: Es un lenguaje sencillo para pedirle datos específicos a una base de datos (como filtrar una tabla gigante de Excel mediante preguntas escritas).",
    puestos: ["Analista de Datos Junior", "Especialista de Reportes BI", "Analista de Riesgos"]
  },
  wireframe: {
    significado: "Wireframe: Es el boceto o plano básico en blanco y negro de una página web o aplicación antes de ponerle colores definitivos.",
    puestos: ["Diseñador UX/UI", "Arquitecto de Información", "Product Designer"]
  },
  crm: {
    significado: "CRM: Es un programa donde las empresas guardan el historial de contacto, consultas y compras de cada cliente para atenderlo mejor.",
    puestos: ["Ejecutivo de Éxito del Cliente (Customer Success)", "Analista Comercial Digital", "Supervisor de Soporte"]
  }
};

let terminoActual = "";

document.getElementById("form-s3-traductor").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("s3-palabra-tecnica");
  const err = document.getElementById("s3-traductor-err");
  const raw = input.value.trim();

  if (!raw) {
    input.setAttribute("aria-invalid", "true");
    err.textContent = "Escribe una palabra técnica para traducirla (ej. KPI, Scrum, SQL).";
    input.focus();
    return;
  }

  input.setAttribute("aria-invalid", "false");
  err.textContent = "";
  terminoActual = raw.toLowerCase();

  const entry = diccionarioTecnico[terminoActual] || {
    significado: `"${raw}": Término técnico utilizado en entornos digitales para describir procesos, herramientas o estándares específicos de un puesto.`,
    puestos: [`Especialista en ${raw}`, `Analista de Procesos Digitales`, `Consultor de Transformación`]
  };

  document.getElementById("s3-traduccion-definicion").textContent = entry.significado;
  document.getElementById("s3-traduccion-salida").hidden = false;
  document.getElementById("s3-puestos-relacionados").hidden = true;

  globalStatus.textContent = `Traducción lista para "${raw}". La IA te pregunta si deseas ver puestos que usan este término.`;
});

document.getElementById("btn-saber-mas-si").addEventListener("click", () => {
  const entry = diccionarioTecnico[terminoActual] || {
    puestos: [`Especialista en ${terminoActual.toUpperCase()}`, "Analista de Operaciones Digitales", "Coordinador de Proyectos"]
  };
  const box = document.getElementById("s3-puestos-relacionados");
  box.innerHTML = `
    <strong>Puestos de trabajo que usan "${terminoActual.toUpperCase()}":</strong>
    <ul>
      ${entry.puestos.map((p) => `<li>${p} — <em>Compatible con ruta de reconversión</em></li>`).join("")}
    </ul>
  `;
  box.hidden = false;
  globalStatus.textContent = `Mostrando puestos laborales donde se utiliza "${terminoActual.toUpperCase()}".`;
});

document.getElementById("btn-saber-mas-no").addEventListener("click", () => {
  document.getElementById("s3-puestos-relacionados").hidden = true;
  globalStatus.textContent = "Se mantuvo únicamente la definición en lenguaje claro.";
});

/* ==========================================================================
   INICIALIZACIÓN DE LAS 3 INTERFACES AL CARGAR
   ========================================================================== */
renderVacantesS1();
renderSegmento2();
renderComparativoS2();
renderSectoresS3();
actualizarPasoGuia();