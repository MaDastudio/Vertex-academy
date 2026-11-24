const WHATSAPP_NUMBER = "5521968313883";
const INSTAGRAM_PROFILE = "https://www.instagram.com/vertexarquiteturaengenharia/";
const DEFAULT_ADMIN_PASS = "vertex2026";

const STORAGE_KEYS = {
  leads: "vertex_crm_leads_v1",
  candidates: "vertex_crm_candidates_v1",
  showcase: "vertex_instagram_showcase_v1",
  infinitepay: "vertex_infinitepay_links_v1",
  adminPass: "vertex_admin_pass_v1",
  supabase: "vertex_supabase_cfg_v1",
  adminLogged: "vertex_admin_session_v1"
};

const SPECIALTIES_DATA = [
  {
    title: "Pisos, Cerâmicas e Porcelanato",
    desc: "Assentamento nivelado de pisos, revestimentos cerâmicos, azulejos e porcelanatos em áreas internas e externas.",
    serviceValue: "Pisos, Cerâmicas e Porcelanato"
  },
  {
    title: "Tetos e Paredes em Gesso Drywall",
    desc: "Execução de rebaixamentos, divisórias, sancas de iluminação e cortineiros com acabamento uniforme.",
    serviceValue: "Gesso Drywall, Sancas e Cortineiros"
  },
  {
    title: "Demolição e Retirada de Entulho",
    desc: "Demolições controladas e remoção de entulho mantendo a organização e a segurança do ambiente.",
    serviceValue: "Demolição e Retirada de Entulho"
  },
  {
    title: "Encanamento e Tubulações",
    desc: "Instalação, troca e reparos em tubulações de água fria, quente e esgoto com testes de estanqueidade.",
    serviceValue: "Encanamento e Tubulações"
  },
  {
    title: "Construções em Alvenaria",
    desc: "Levantamento de paredes, ampliações, reforços e estruturas em alvenaria no esquadro e prumo.",
    serviceValue: "Construções em Alvenaria"
  },
  {
    title: "Pintura e Reparos",
    desc: "Preparação de superfície, massa corrida, lixamento, pintura interna e externa e reparos pontuais.",
    serviceValue: "Pintura e Reparos"
  }
];

const PLANS_DATA = [
  {
    badge: "Essencial",
    name: "Plano Renovação Rápida",
    price: "A partir de R$ 1.800",
    note: "Ideal para revitalizar ambientes sem demolição pesada",
    featured: false,
    items: [
      "Pintura e preparação de paredes e tetos",
      "Correção de trincas, furos e nivelamentos",
      "Reparos pontuais de acabamento"
    ],
    serviceValue: "Pacote Renovação Rápida"
  },
  {
    badge: "Mais Escolhido",
    name: "Plano Acabamento & Drywall",
    price: "A partir de R$ 4.500",
    note: "Modernização de tetos, iluminação e revestimentos",
    featured: true,
    items: [
      "Rebaixamento em drywall, sancas e cortineiros",
      "Instalação de pisos, cerâmicas ou porcelanato",
      "Acabamento completo e entrega limpa"
    ],
    serviceValue: "Pacote Acabamento & Drywall"
  },
  {
    badge: "Projeto Completo",
    name: "Plano Obra & Reforma Geral",
    price: "Sob medida",
    note: "Para reformas integradas ou novas construções",
    featured: false,
    items: [
      "Alvenaria, demolição e retirada de entulho",
      "Tubulações hidráulicas, drywall e revestimentos",
      "Acompanhamento técnico do início ao fim"
    ],
    serviceValue: "Pacote Obra & Reforma Completa"
  }
];

const DEFAULT_SHOWCASE = [
  {
    id: "obra-1",
    category: "Drywall & Iluminação",
    title: "Rebaixamento de Teto com Sanca e LED",
    caption: "Acabamento liso e alinhado para iluminação indireta moderna.",
    likes: 48,
    accent: true,
    url: INSTAGRAM_PROFILE
  },
  {
    id: "obra-2",
    category: "Obras & Estrutura",
    title: "Execução Estrutural e Drywall em Andamento",
    caption: "Acompanhamento de frentes de obra com organização e precisão.",
    likes: 64,
    accent: false,
    url: INSTAGRAM_PROFILE
  },
  {
    id: "obra-3",
    category: "Reparos Residenciais",
    title: "Troca de Tomadas Antigas por Padrão Novo",
    caption: "Substituição segura e limpa sem precisar gastar com serviços caros.",
    likes: 73,
    accent: false,
    url: INSTAGRAM_PROFILE
  }
];

const COURSES_DATA = [
  {
    id: "eletrica",
    level: "Iniciante",
    title: "Elétrica Residencial & Tomadas",
    description: "Aprenda com segurança a desligar o circuito certo, identificar fios e trocar tomadas e interruptores por conta própria.",
    priceLabel: "R$ 47,00",
    lessons: [
      {
        title: "Aula 01: Segurança e desligamento do disjuntor correto",
        summary: "Como identificar o circuito certo no quadro e trabalhar com segurança antes de abrir qualquer caixa.",
        materials: [
          "Chaves de fenda e Phillips isoladas",
          "Alicate universal e desencapador",
          "Fita isolante de boa qualidade",
          "Chave de teste ou multímetro",
          "Conjunto de tomada ou interruptor compatível"
        ]
      },
      {
        title: "Aula 02: Fase, neutro e terra na prática",
        summary: "Como conferir os condutores na caixa elétrica e fazer conexões firmes sem folgas.",
        materials: [
          "Conectores ou bornes adequados",
          "Chave de teste de tensão",
          "Alicate de corte e bico"
        ]
      },
      {
        title: "Aula 03: Troca de tomada antiga para padrão novo",
        summary: "Passo a passo completo da substituição, fixação na caixa e teste final do ponto.",
        materials: [
          "Espelho e módulo de tomada novo",
          "Parafusos de fixação",
          "Pano limpo para finalização"
        ]
      }
    ]
  },
  {
    id: "pintura",
    level: "Prático",
    title: "Pintura & Massa Corrida na Prática",
    description: "Prepare paredes, aplique massa corrida, lixe sem deixar marcas e finalize a pintura com aspecto profissional.",
    priceLabel: "R$ 67,00",
    lessons: [
      {
        title: "Aula 01: Preparação da parede, limpeza e selagem",
        summary: "Como avaliar imperfeições, remover partes soltas e preparar a superfície antes da massa.",
        materials: [
          "Espátula e desempenadeira de aço",
          "Massa corrida ou acrílica conforme o local",
          "Lixa para parede e taco de lixamento",
          "Rolo de pintura, bandeja e pincel"
        ]
      },
      {
        title: "Aula 02: Aplicação de massa corrida e lixamento nivelado",
        summary: "Camadas finas e uniformes para evitar excesso de lixa e garantir parede lisa.",
        materials: [
          "Desempenadeira de aço flexível",
          "Espátula flexível",
          "Lixas grana 150 e 220"
        ]
      },
      {
        title: "Aula 03: Recorte, aplicação de tinta e acabamento final",
        summary: "Técnica de recorte em cantos e rodapés e aplicação cruzada com rolo.",
        materials: [
          "Tinta acrílica ou látex da cor escolhida",
          "Rolo de lã adequado à superfície",
          "Fita crepe e lona de proteção"
        ]
      }
    ]
  },
  {
    id: "drywall",
    level: "Intermediário",
    title: "Drywall, Sancas & Cortineiros",
    description: "Entenda perfis, montantes, fixação de chapas, tratamento de juntas e detalhes para iluminação embutida.",
    priceLabel: "R$ 97,00",
    lessons: [
      {
        title: "Aula 01: Estrutura metálica, nível laser e marcação",
        summary: "Como tirar o nível do ambiente e fixar guias e montantes com firmeza.",
        materials: [
          "Guias e montantes metálicos",
          "Chapas de gesso acartonado",
          "Parafusos ponta agulha e broca",
          "Parafusadeira, trena e nível"
        ]
      },
      {
        title: "Aula 02: Fixação das chapas e tratamento de juntas",
        summary: "Posicionamento das chapas, fita de papel ou tela e massa para junta sem trincas.",
        materials: [
          "Fita para junta de drywall",
          "Massa específica para tratamento de juntas",
          "Espátulas de 6 e 10 polegadas"
        ]
      },
      {
        title: "Aula 03: Recorte para spots e espaço de cortineiro",
        summary: "Marcação e acabamento limpo para embutir iluminação e cortineiros.",
        materials: [
          "Serra copo ou tico-tico",
          "Régua de alumínio e esquadro",
          "Lixa fina para arremate"
        ]
      }
    ]
  }
];

function getStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function setStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // Ignora falhas de armazenamento local em contextos restritos
  }
}

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

async function syncToSupabaseIfConfigured(table, payload) {
  const cfg = getStorage(STORAGE_KEYS.supabase, null);
  if (!cfg || !cfg.url || !cfg.key) return false;
  try {
    const endpoint = `${cfg.url.replace(/\/+$/, "")}/rest/v1/${table}`;
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: cfg.key,
        Authorization: `Bearer ${cfg.key}`,
        Prefer: "return=minimal"
      },
      body: JSON.stringify(payload)
    });
    return res.ok;
  } catch (err) {
    return false;
  }
}

/* NAVEGAÇÃO DO SITE PÚBLICO */
function initPublicSite() {
  const appMain = document.getElementById("appMain");
  if (!appMain) return;

  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const mobileToggle = document.getElementById("mobileMenuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function navigateTo(pageName) {
    document.querySelectorAll(".page-view").forEach((view) => {
      view.classList.toggle("active", view.id === `page-${pageName}`);
    });

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      const isMatch = btn.getAttribute("data-nav") === pageName;
      if (btn.classList.contains("nav-link") || btn.classList.contains("mobile-nav-link")) {
        btn.classList.toggle("active", isMatch);
      }
    });

    const isAcademy = pageName === "academy";
    document.body.classList.toggle("academy-active", isAcademy);

    if (mobileDrawer) mobileDrawer.classList.remove("open");
    if (mobileToggle) mobileToggle.setAttribute("aria-expanded", "false");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-nav");
      if (target) navigateTo(target);
    });
  });

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener("click", () => {
      const willOpen = !mobileDrawer.classList.contains("open");
      mobileDrawer.classList.toggle("open", willOpen);
      mobileToggle.setAttribute("aria-expanded", String(willOpen));
    });
  }

  renderShowcase();
  renderSpecialties();
  renderPlans();
  renderCourses();
  initBudgetForm();
  initCareersForm();
  initClassroomModal();
  initCheckoutModal();
}

function renderShowcase() {
  const grid = document.getElementById("instagramShowcaseGrid");
  if (!grid) return;
  const items = getStorage(STORAGE_KEYS.showcase, DEFAULT_SHOWCASE);

  grid.innerHTML = items
    .map((item) => {
      const msg = `Olá Vertex Engenharia! Vi "${item.title}" no Instagram e gostaria de um orçamento parecido.`;
      return `
        <article class="portfolio-card">
          <div class="portfolio-thumb ${item.accent ? "accent" : ""}">
            <span class="portfolio-tag">${escapeHtml(item.category)}</span>
            <h3>${escapeHtml(item.title)}</h3>
          </div>
          <p>${escapeHtml(item.caption)}</p>
          <div class="portfolio-meta">
            <span>${item.likes || 45} curtidas</span>
            <a href="${escapeAttr(item.url || INSTAGRAM_PROFILE)}" target="_blank" rel="noopener noreferrer">Ver no Instagram</a>
          </div>
          <div class="portfolio-actions">
            <a href="${whatsappLink(msg)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-uniform">
              Quero um orçamento parecido
            </a>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderSpecialties() {
  const grid = document.getElementById("specialtiesGrid");
  if (!grid) return;

  grid.innerHTML = SPECIALTIES_DATA.map(
    (spec) => `
      <article class="specialty-card">
        <h3>${escapeHtml(spec.title)}</h3>
        <p>${escapeHtml(spec.desc)}</p>
        <div class="card-footer-action">
          <button type="button" class="btn btn-outline btn-uniform btn-full select-service-btn" data-service="${escapeAttr(spec.serviceValue)}">
            Solicitar Orçamento
          </button>
        </div>
      </article>
    `
  ).join("");

  grid.querySelectorAll(".select-service-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const service = btn.getAttribute("data-service") || "";
      const selectEl = document.getElementById("budgetServiceType");
      if (selectEl && service) selectEl.value = service;
      openSectionFromExternal("orcamento");
    });
  });
}

function renderPlans() {
  const grid = document.getElementById("plansGrid");
  if (!grid) return;

  grid.innerHTML = PLANS_DATA.map(
    (plan) => `
      <article class="plan-card ${plan.featured ? "featured" : ""}">
        <span class="plan-badge">${escapeHtml(plan.badge)}</span>
        <h3>${escapeHtml(plan.name)}</h3>
        <div class="plan-price">
          ${escapeHtml(plan.price)}
          <span>${escapeHtml(plan.note)}</span>
        </div>
        <ul class="card-features">
          ${plan.items.map((it) => `<li>${escapeHtml(it)}</li>`).join("")}
        </ul>
        <div class="card-footer-action">
          <button type="button" class="btn ${plan.featured ? "btn-primary" : "btn-outline"} btn-uniform btn-full select-plan-btn" data-service="${escapeAttr(plan.serviceValue)}">
            Escolher Este Plano
          </button>
        </div>
      </article>
    `
  ).join("");

  grid.querySelectorAll(".select-plan-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const service = btn.getAttribute("data-service") || "";
      const selectEl = document.getElementById("budgetServiceType");
      if (selectEl && service) selectEl.value = service;
      openSectionFromExternal("orcamento");
    });
  });
}

function openSectionFromExternal(pageName) {
  document.querySelectorAll(".page-view").forEach((view) => {
    view.classList.toggle("active", view.id === `page-${pageName}`);
  });
  document.querySelectorAll(".nav-link, .mobile-nav-link").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-nav") === pageName);
  });
  document.body.classList.toggle("academy-active", pageName === "academy");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCourses() {
  const grid = document.getElementById("coursesGrid");
  if (!grid) return;

  grid.innerHTML = COURSES_DATA.map(
    (course) => `
      <article class="course-card">
        <span class="course-level">${escapeHtml(course.level)}</span>
        <h3>${escapeHtml(course.title)}</h3>
        <p>${escapeHtml(course.description)}</p>
        <div class="course-price">${escapeHtml(course.priceLabel)}</div>
        <div class="course-actions">
          <button type="button" class="btn btn-primary btn-uniform open-checkout-btn" data-course-id="${escapeAttr(course.id)}">
            Inscrever-se (InfinitePay)
          </button>
          <button type="button" class="btn btn-secondary btn-uniform open-classroom-btn" data-course-id="${escapeAttr(course.id)}">
            Abrir Sala de Aula
          </button>
        </div>
      </article>
    `
  ).join("");
}

/* FORMULÁRIO DE ORÇAMENTO */
function initBudgetForm() {
  const form = document.getElementById("budgetForm");
  if (!form) return;

  const photoInput = document.getElementById("budgetPhotos");
  const previewBox = document.getElementById("budgetPhotoPreview");
  const feedback = document.getElementById("budgetFeedback");

  if (photoInput && previewBox) {
    photoInput.addEventListener("change", () => {
      previewBox.innerHTML = "";
      const files = Array.from(photoInput.files || []);
      files.slice(0, 6).forEach((file) => {
        const reader = new FileReader();
        reader.onload = (ev) => {
          const img = document.createElement("img");
          img.src = String(ev.target && ev.target.result ? ev.target.result : "");
          img.alt = file.name;
          img.className = "photo-preview-thumb";
          previewBox.appendChild(img);
        };
        reader.readAsDataURL(file);
      });
    });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nome = document.getElementById("budgetName").value.trim();
    const telefone = document.getElementById("budgetPhone").value.trim();
    const endereco = document.getElementById("budgetAddress").value.trim();
    const tipoTrabalho = document.getElementById("budgetServiceType").value.trim();
    const valorDisponivel = document.getElementById("budgetAmountRange").value.trim();
    const mensagem = document.getElementById("budgetMessage").value.trim();
    const photoCount = photoInput && photoInput.files ? photoInput.files.length : 0;

    if (!nome || !telefone || !endereco || !tipoTrabalho || !valorDisponivel) {
      showFeedback(feedback, "Preencha nome, telefone, endereço, tipo de trabalho e valor disponível.", "error");
      return;
    }

    const record = {
      id: `lead_${Date.now()}`,
      nome,
      telefone,
      endereco,
      tipo_trabalho: tipoTrabalho,
      valor_disponivel: valorDisponivel,
      mensagem,
      fotos_enviadas: photoCount,
      criado_em: new Date().toLocaleDateString("pt-BR")
    };

    const leads = getStorage(STORAGE_KEYS.leads, []);
    leads.unshift(record);
    setStorage(STORAGE_KEYS.leads, leads);
    await syncToSupabaseIfConfigured("orcamentos", record);

    showFeedback(
      feedback,
      "Recebemos sua solicitação. Assim que analisarmos o seu pedido, entraremos em contato.",
      "success"
    );
    form.reset();
    if (previewBox) previewBox.innerHTML = "";
  });
}

/* FORMULÁRIO DE VAGAS */
function initCareersForm() {
  const form = document.getElementById("careersForm");
  if (!form) return;
  const feedback = document.getElementById("careersFeedback");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nome = document.getElementById("careerName").value.trim();
    const telefone = document.getElementById("careerPhone").value.trim();
    const bairroCidade = document.getElementById("careerNeighborhood").value.trim();
    const experiencia = document.getElementById("careerExperience").value.trim();
    const observacoes = document.getElementById("careerNotes").value.trim();
    const especialidades = Array.from(form.querySelectorAll('input[name="especialidades"]:checked')).map(
      (cb) => cb.value
    );

    if (!nome || !telefone || !bairroCidade || !experiencia || especialidades.length === 0) {
      showFeedback(feedback, "Preencha seus dados e selecione ao menos uma especialidade.", "error");
      return;
    }

    const candidate = {
      id: `cand_${Date.now()}`,
      nome,
      telefone,
      bairro_cidade: bairroCidade,
      experiencia,
      especialidades,
      observacoes,
      criado_em: new Date().toLocaleDateString("pt-BR")
    };

    const candidates = getStorage(STORAGE_KEYS.candidates, []);
    candidates.unshift(candidate);
    setStorage(STORAGE_KEYS.candidates, candidates);
    await syncToSupabaseIfConfigured("candidatos", candidate);

    showFeedback(feedback, "Cadastro enviado com sucesso. Nossa equipe analisará seu perfil.", "success");
    form.reset();
  });
}

/* SALA DE AULA VIRTUAL */
function initClassroomModal() {
  const modal = document.getElementById("classroomModal");
  const closeBtn = document.getElementById("closeClassroomModal");
  const titleEl = document.getElementById("classroomCourseTitle");
  const stageEl = document.getElementById("lessonVideoStage");
  const materialsEl = document.getElementById("lessonMaterialsList");
  const modulesEl = document.getElementById("courseModulesList");

  if (!modal || !closeBtn) return;

  function renderLesson(course, lessonIndex) {
    const lesson = course.lessons[lessonIndex] || course.lessons[0];
    if (stageEl) {
      stageEl.innerHTML = `
        <div class="video-play-circle">▶</div>
        <h3>${escapeHtml(lesson.title)}</h3>
        <p>${escapeHtml(lesson.summary)}</p>
      `;
    }

    if (materialsEl) {
      materialsEl.innerHTML = lesson.materials.map((m) => `<li>${escapeHtml(m)}</li>`).join("");
    }

    if (modulesEl) {
      modulesEl.innerHTML = course.lessons
        .map(
          (item, idx) => `
            <button type="button" class="module-item-btn ${idx === lessonIndex ? "active" : ""}" data-lesson-idx="${idx}">
              <span class="module-play-icon">▶</span>
              <span class="module-title-text">${escapeHtml(item.title)}</span>
            </button>
          `
        )
        .join("");

      modulesEl.querySelectorAll(".module-item-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-lesson-idx") || 0);
          renderLesson(course, idx);
        });
      });
    }
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest(".open-classroom-btn");
    if (!trigger) return;
    const courseId = trigger.getAttribute("data-course-id");
    const course = COURSES_DATA.find((c) => c.id === courseId) || COURSES_DATA[0];
    if (titleEl) titleEl.textContent = course.title;
    renderLesson(course, 0);
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

/* CHECKOUT INFINITEPAY */
function initCheckoutModal() {
  const modal = document.getElementById("checkoutModal");
  const closeBtn = document.getElementById("closeCheckoutModal");
  const nameEl = document.getElementById("checkoutCourseName");
  const priceEl = document.getElementById("checkoutCoursePrice");
  const form = document.getElementById("checkoutForm");

  if (!modal || !closeBtn || !form) return;

  let activeCourse = COURSES_DATA[0];

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest(".open-checkout-btn");
    if (!trigger) return;
    const courseId = trigger.getAttribute("data-course-id");
    activeCourse = COURSES_DATA.find((c) => c.id === courseId) || COURSES_DATA[0];
    if (nameEl) nameEl.textContent = activeCourse.title;
    if (priceEl) priceEl.textContent = activeCourse.priceLabel;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const studentName = document.getElementById("studentName").value.trim();
    const studentEmail = document.getElementById("studentEmail").value.trim();
    const studentWhatsapp = document.getElementById("studentWhatsapp").value.trim();

    if (!studentName || !studentEmail || !studentWhatsapp) return;

    const links = getStorage(STORAGE_KEYS.infinitepay, {});
    const targetUrl =
      links[activeCourse.id] ||
      whatsappLink(
        `Olá Vertex Academy! Quero realizar minha inscrição no curso "${activeCourse.title}" (${activeCourse.priceLabel}). Nome: ${studentName}, E-mail: ${studentEmail}, WhatsApp: ${studentWhatsapp}.`
      );

    window.open(targetUrl, "_blank", "noopener,noreferrer");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    form.reset();
  });

  closeBtn.addEventListener("click", () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }
  });
}

/* ÁREA ADMINISTRATIVA ISOLADA (admin.html) */
function initAdminPage() {
  const loginBox = document.getElementById("adminLoginBox");
  const dashboard = document.getElementById("adminDashboard");
  if (!loginBox || !dashboard) return;

  const loginForm = document.getElementById("adminLoginForm");
  const loginFeedback = document.getElementById("adminLoginFeedback");
  const logoutBtn = document.getElementById("adminLogoutBtn");

  function setLoggedIn(isLogged) {
    loginBox.style.display = isLogged ? "none" : "block";
    dashboard.style.display = isLogged ? "block" : "none";
    if (logoutBtn) logoutBtn.style.display = isLogged ? "inline-flex" : "none";
    setStorage(STORAGE_KEYS.adminLogged, isLogged);
    if (isLogged) {
      renderAdminLeads();
      renderAdminCandidates();
      renderAdminShowcase();
      loadAdminSettings();
    }
  }

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const typed = document.getElementById("adminPassInput").value;
    const savedPass = getStorage(STORAGE_KEYS.adminPass, DEFAULT_ADMIN_PASS);
    if (typed === savedPass) {
      setLoggedIn(true);
    } else {
      showFeedback(loginFeedback, "Senha inválida.", "error");
    }
  });

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => setLoggedIn(false));
  }

  document.querySelectorAll(".admin-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-admin-tab");
      document.querySelectorAll(".admin-tab-btn").forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.classList.toggle("btn-primary", b === btn);
        b.classList.toggle("btn-outline", b !== btn);
      });
      document.querySelectorAll(".admin-panel").forEach((panel) => {
        panel.classList.toggle("active", panel.id === `admin-tab-${tab}`);
      });
    });
  });

  const addShowcaseForm = document.getElementById("addShowcaseForm");
  if (addShowcaseForm) {
    addShowcaseForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const category = document.getElementById("postCategory").value.trim();
      const title = document.getElementById("postTitle").value.trim();
      const caption = document.getElementById("postCaption").value.trim();
      const url = document.getElementById("postUrl").value.trim();
      if (!category || !title || !caption || !url) return;

      const list = getStorage(STORAGE_KEYS.showcase, DEFAULT_SHOWCASE);
      list.unshift({
        id: `post_${Date.now()}`,
        category,
        title,
        caption,
        likes: 1,
        accent: list.length % 2 === 0,
        url
      });
      setStorage(STORAGE_KEYS.showcase, list);
      addShowcaseForm.reset();
      showFeedback(document.getElementById("showcaseFeedback"), "Amostra salva.", "success");
      renderAdminShowcase();
    });
  }

  const infinitePayForm = document.getElementById("infinitePayForm");
  if (infinitePayForm) {
    infinitePayForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const links = {
        eletrica: document.getElementById("linkEletrica").value.trim(),
        pintura: document.getElementById("linkPintura").value.trim(),
        drywall: document.getElementById("linkDrywall").value.trim(),
        hidraulica: document.getElementById("linkHidraulica").value.trim()
      };
      setStorage(STORAGE_KEYS.infinitepay, links);
      showFeedback(document.getElementById("infinitePayFeedback"), "Links salvos com sucesso.", "success");
    });
  }

  const changePasswordForm = document.getElementById("changePasswordForm");
  if (changePasswordForm) {
    changePasswordForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nextPass = document.getElementById("newAdminPass").value;
      if (nextPass.length < 6) {
        showFeedback(document.getElementById("passwordFeedback"), "Use pelo menos 6 caracteres.", "error");
        return;
      }
      setStorage(STORAGE_KEYS.adminPass, nextPass);
      changePasswordForm.reset();
      showFeedback(document.getElementById("passwordFeedback"), "Senha atualizada.", "success");
    });
  }

  const supabaseConfigForm = document.getElementById("supabaseConfigForm");
  if (supabaseConfigForm) {
    supabaseConfigForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const url = document.getElementById("sbUrlInput").value.trim();
      const key = document.getElementById("sbKeyInput").value.trim();
      setStorage(STORAGE_KEYS.supabase, { url, key });
      showFeedback(document.getElementById("supabaseFeedback"), "Configuração Supabase salva.", "success");
    });
  }

  setLoggedIn(Boolean(getStorage(STORAGE_KEYS.adminLogged, false)));
}

function renderAdminLeads() {
  const container = document.getElementById("adminLeadsList");
  if (!container) return;
  const leads = getStorage(STORAGE_KEYS.leads, []);
  if (leads.length === 0) {
    container.innerHTML = "<p>Nenhum orçamento registrado até o momento.</p>";
    return;
  }
  container.innerHTML = leads
    .map((lead) => {
      const followUpMsg = `Olá ${lead.nome}! Aqui é da Vertex Engenharia. Tudo bem? Passando para saber como está ficando o serviço de ${lead.tipo_trabalho} e se está tudo conforme o esperado.`;
      return `
        <div class="admin-record-card">
          <strong>${escapeHtml(lead.nome)}</strong> · <span>${escapeHtml(lead.telefone)}</span>
          <div><small>Serviço: ${escapeHtml(lead.tipo_trabalho)} · Faixa: ${escapeHtml(lead.valor_disponivel)}</small></div>
          <div><small>Endereço: ${escapeHtml(lead.endereco)} (${escapeHtml(lead.criado_em || "")})</small></div>
          <div class="admin-record-actions">
            <a href="${whatsappLink(followUpMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-uniform">
              Enviar Pós-Obra no WhatsApp
            </a>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderAdminCandidates() {
  const container = document.getElementById("adminCandidatesList");
  if (!container) return;
  const candidates = getStorage(STORAGE_KEYS.candidates, []);
  if (candidates.length === 0) {
    container.innerHTML = "<p>Nenhum candidato cadastrado até o momento.</p>";
    return;
  }
  container.innerHTML = candidates
    .map(
      (c) => `
        <div class="admin-record-card">
          <strong>${escapeHtml(c.nome)}</strong> · <span>${escapeHtml(c.telefone)}</span>
          <div><small>${escapeHtml(c.bairro_cidade)} · Experiência: ${escapeHtml(c.experiencia)}</small></div>
          <div><small>Especialidades: ${escapeHtml((c.especialidades || []).join(", "))}</small></div>
        </div>
      `
    )
    .join("");
}

function renderAdminShowcase() {
  const container = document.getElementById("adminShowcaseList");
  if (!container) return;
  const items = getStorage(STORAGE_KEYS.showcase, DEFAULT_SHOWCASE);
  container.innerHTML = items
    .map(
      (item, idx) => `
        <div class="admin-record-card">
          <strong>${escapeHtml(item.title)}</strong>
          <div><small>${escapeHtml(item.category)} — ${escapeHtml(item.caption)}</small></div>
          <div class="admin-record-actions">
            <button type="button" class="btn btn-outline btn-uniform remove-showcase-btn" data-idx="${idx}">Remover</button>
          </div>
        </div>
      `
    )
    .join("");

  container.querySelectorAll(".remove-showcase-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-idx"));
      const current = getStorage(STORAGE_KEYS.showcase, DEFAULT_SHOWCASE);
      current.splice(idx, 1);
      setStorage(STORAGE_KEYS.showcase, current);
      renderAdminShowcase();
    });
  });
}

function loadAdminSettings() {
  const links = getStorage(STORAGE_KEYS.infinitepay, {});
  if (document.getElementById("linkEletrica")) document.getElementById("linkEletrica").value = links.eletrica || "";
  if (document.getElementById("linkPintura")) document.getElementById("linkPintura").value = links.pintura || "";
  if (document.getElementById("linkDrywall")) document.getElementById("linkDrywall").value = links.drywall || "";
  if (document.getElementById("linkHidraulica")) document.getElementById("linkHidraulica").value = links.hidraulica || "";

  const sb = getStorage(STORAGE_KEYS.supabase, {});
  if (document.getElementById("sbUrlInput")) document.getElementById("sbUrlInput").value = sb.url || "";
  if (document.getElementById("sbKeyInput")) document.getElementById("sbKeyInput").value = sb.key || "";
}

function showFeedback(el, message, type) {
  if (!el) return;
  el.textContent = message;
  el.className = `form-feedback show ${type}`;
}

function escapeHtml(str) {
  return String(str || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeAttr(str) {
  return escapeHtml(str);
}

document.addEventListener("DOMContentLoaded", () => {
  initPublicSite();
  initAdminPage();
});
