// ============================================================================
// CÉREBRO DE OPERAÇÃO — Painel Central
// IMPORTANTE: Não armazene senhas em texto puro, tokens de API ou chaves
// privadas neste arquivo. O GitHub Pages é público.
// ============================================================================

// Hash SHA-256 da senha de acesso (personalizado)
const AUTH_HASH = "1a415dabe2ec6d03f7ecc6d64ad37b917673f90216800b856e76eec950d3638d";
const SESSION_KEY = "cerebro_unlocked";
const BACKUP_DATE_KEY = "cerebro_last_backup";
const CHECKLIST_KEY = "cerebro_backup_checklist";

// Data padrão do último backup (pode ser atualizada pelo botão ↻ no painel)
const DEFAULT_BACKUP_DATE = "2026-12-28";

// Catálogo dos projetos mapeados em BRAIN
const PROJECTS = [
  {
    id: "rotina-spa",
    slot: "top-left",
    icon: "⚖️",
    category: "Jurídico & Automação",
    title: "Rotina SPA",
    folder: "ROTINA SPA",
    description:
      "Sistema de gestão de prazos e rotinas jurídicas (GAP/SPA Prefeitura), com automação em PowerShell, extração de planilhas, formatação de minutas e painel web publicado.",
    stack: ["PowerShell", "JSON", "VBScript", "Firebase", "GitHub Pages"],
    siteUrl: "https://raquelsilvaadvogada-design.github.io/painel-gap/",
    repoUrl: "https://github.com/raquelsilvaadvogada-design/painel-gap",
    restoreSteps: [
      "Restaure a pasta BRAIN\\ROTINA SPA completa a partir do backup no Google Drive.",
      "Verifique se o Git e o PowerShell estão instalados e execute Set-ExecutionPolicy RemoteSigned -Scope CurrentUser.",
      "Confira se os caminhos da pasta iCloudDrive\\PEÇAS ESTÁGIO e scripts em ROTINA SPA\\scripts\\ batem com o novo PC.",
      "Para publicar atualizações do painel, rode gerar-painel.ps1 dentro de ROTINA SPA."
    ],
    backupChecklist: [
      "Arquivos JSON locais: dados.json, controle.json e status.json",
      "Configuração local: firebase-config.json e painel-senha.dat",
      "Planilha matriz PRAZOS - GAP.xlsx e pasta modelos-base/",
      "Pasta processos/ e arquivados/"
    ]
  },
  {
    id: "estudio-raquel",
    slot: "top-right",
    icon: "📚",
    category: "Estudos & PWA",
    title: "Estúdio da Raquel",
    folder: "estudio-raquel",
    description:
      "Aplicativo web progressivo (PWA) para estudos de Procuradorias e Inglês, com flashcards, questões (remoção automática após resposta, trava de 30 dias e mescla round-robin na aba Todas), lei seca, súmulas com rodízio de lidas por rodada, áudio em inglês lento (0.55x) com rodízio de ouvidos, gráficos (Chart.js), Spotify/Pomodoro/mascotes e sincronização via Firestore (revisado e publicado em 31/12/2026).",
    stack: ["HTML5", "CSS3", "JavaScript", "PWA", "Chart.js", "Firestore"],
    siteUrl: "https://raquelsilvaadvogada-design.github.io/estudio-raquel/",
    repoUrl: "https://github.com/raquelsilvaadvogada-design/estudio-raquel",
    restoreSteps: [
      "Clone o repositório: git clone https://github.com/raquelsilvaadvogada-design/estudio-raquel.git",
      "Abra index.html com Live Server ou publique diretamente via GitHub Pages (branch main).",
      "Caso configure um novo projeto Firebase, atualize as credenciais públicas de cliente no painel do app."
    ],
    backupChecklist: [
      "Bases de estudo em JSON (flashcards, questoes, leiseca, sumulas, reading)",
      "Exportação periódica do progresso armazenado no Firestore / navegador",
      "Regras de segurança do Firestore no Console do Firebase"
    ]
  },
  {
    id: "delicias-eudete",
    slot: "bottom-left",
    icon: "🍰",
    category: "Cardápio Digital",
    title: "Delícias da Eudete",
    folder: "delicias-da-eudete",
    description:
      "Cardápio digital responsivo para a confeitaria artesanal Delícias da Eudete (Ilhéus - BA), com vitrine de produtos, galeria de fotos e pedidos rápidos.",
    stack: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
    siteUrl: "https://queldiscilheus-ops.github.io/cardapio-delicias-da-eudete/",
    repoUrl: "https://github.com/queldiscilheus-ops/cardapio-delicias-da-eudete",
    restoreSteps: [
      "Clone o repositório: git clone https://github.com/queldiscilheus-ops/cardapio-delicias-da-eudete.git",
      "Para testar localmente, basta abrir index.html no navegador ou usar Live Server.",
      "Qualquer alteração enviada para a branch main atualiza automaticamente o GitHub Pages."
    ],
    backupChecklist: [
      "Pasta FOTOS/ com imagens originais em alta resolução",
      "Textos de preços e descrições sazonais caso tenha rascunhos fora do Git"
    ]
  },
  {
    id: "atelie-som-e-fe",
    slot: "bottom-right",
    icon: "🎵",
    category: "Educação Musical",
    title: "Ateliê Som & Fé",
    folder: "atelie-som-e-fe",
    description:
      "Plataforma interativa de atividades musicais e histórias bíblicas infantis com módulos dedicados (figuras rítmicas, som e silêncio, Natal, Páscoa e Jonas).",
    stack: ["HTML5", "CSS3", "JavaScript", "Módulos Estáticos"],
    siteUrl: "https://raquelsilvaadvogada-design.github.io/atelie-som-e-fe/painel/",
    repoUrl: "https://github.com/raquelsilvaadvogada-design/atelie-som-e-fe",
    restoreSteps: [
      "Clone o repositório: git clone https://github.com/raquelsilvaadvogada-design/atelie-som-e-fe.git",
      "Abra index.html (que redireciona para ./painel/) usando um servidor local ou GitHub Pages.",
      "Edite os módulos individuais nas subpastas (natal/, pascoa/, figuras-ritmicas/, etc.)."
    ],
    backupChecklist: [
      "Arquivos de áudio, ilustrações ou PDFs originais não versionados no Git",
      "Rascunhos de novos módulos didáticos"
    ]
  },
  {
    id: "financas-raquel-pedro",
    slot: "bottom-center",
    icon: "💰",
    category: "Finanças Pessoais",
    title: "Finanças Raquel e Pedro",
    folder: "financas-raquel-pedro",
    description:
      "Painel financeiro familiar com Potes em visual de frascos editáveis, entradas e salários por mês (Raquel, Pedro Santa Casa/Unimed e extras), VA + Pote Alimentação, campos Livre Raquel/Pedro nas alocações com recálculo em tempo real, Contas e Cartões, faturas e categorias 100% editáveis e importação JSON (atualizado em 31/12/2026).",
    stack: ["HTML5", "CSS3", "JavaScript", "localStorage", "GitHub Pages"],
    siteUrl: "https://queldiscilheus-ops.github.io/financas-raquel-pedro/",
    repoUrl: "https://github.com/queldiscilheus-ops/financas-raquel-pedro",
    restoreSteps: [
      "Clone o repositório: git clone https://github.com/queldiscilheus-ops/financas-raquel-pedro.git",
      "Abra index.html diretamente no navegador ou publique via GitHub Pages (branch main).",
      "Importe o último arquivo .json exportado na aba Backup / JSON do Mês para restaurar os lançamentos."
    ],
    backupChecklist: [
      "Arquivo .json exportado pela aba Backup / JSON do Mês (dados salvos no localStorage do navegador)",
      "Pasta BRAIN\\financas-raquel-pedro incluída no backup completo"
    ]
  }
];

// Elementos DOM
const lockScreen = document.getElementById("lock-screen");
const appShell = document.getElementById("app-shell");
const lockForm = document.getElementById("lock-form");
const lockCard = document.querySelector(".lock-card");
const passwordInput = document.getElementById("password-input");
const togglePasswordBtn = document.getElementById("toggle-password");
const lockError = document.getElementById("lock-error");
const lockBtn = document.getElementById("lock-btn");

const topbarBackupDate = document.getElementById("topbar-backup-date");
const coreBackupDate = document.getElementById("core-backup-date");
const updateBackupBtn = document.getElementById("update-backup-btn");

const neuralStage = document.getElementById("neural-stage");
const neuralSvg = document.getElementById("neural-svg");
const coreNode = document.getElementById("core-node");
const projectNodesLayer = document.getElementById("project-nodes-layer");

const drawerBackdrop = document.getElementById("drawer-backdrop");
const detailDrawer = document.getElementById("detail-drawer");
const closeDrawerBtn = document.getElementById("close-drawer-btn");
const drawerCategory = document.getElementById("drawer-category");
const drawerTitle = document.getElementById("drawer-title");
const drawerBody = document.getElementById("drawer-body");

// ==================== UTILITÁRIOS DE CRIPTOGRAFIA ====================
async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// ==================== AUTENTICAÇÃO E SESSÃO ====================
function unlockApp() {
  sessionStorage.setItem(SESSION_KEY, "1");
  lockScreen.classList.add("hidden");
  appShell.classList.remove("hidden");
  renderBackupDate();
  renderProjectNodes();
  requestAnimationFrame(desenharConexoes);
}

function lockApp() {
  sessionStorage.removeItem(SESSION_KEY);
  closeDrawer();
  passwordInput.value = "";
  lockError.textContent = "";
  appShell.classList.add("hidden");
  lockScreen.classList.remove("hidden");
  passwordInput.focus();
}

lockForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  lockError.textContent = "";
  const candidate = passwordInput.value;
  if (!candidate) return;

  const digest = await sha256Hex(candidate);
  if (digest === AUTH_HASH) {
    unlockApp();
  } else {
    lockError.textContent = "Chave incorreta. Tente novamente.";
    lockCard.classList.remove("shake");
    void lockCard.offsetWidth;
    lockCard.classList.add("shake");
    passwordInput.select();
  }
});

togglePasswordBtn.addEventListener("click", () => {
  const isPwd = passwordInput.type === "password";
  passwordInput.type = isPwd ? "text" : "password";
});

lockBtn.addEventListener("click", lockApp);

// ==================== DATA DE BACKUP ====================
function formatDateBr(isoDate) {
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function renderBackupDate() {
  const saved = localStorage.getItem(BACKUP_DATE_KEY) || DEFAULT_BACKUP_DATE;
  const formatted = formatDateBr(saved);
  topbarBackupDate.textContent = formatted;
  coreBackupDate.textContent = formatted;
}

updateBackupBtn.addEventListener("click", () => {
  const today = new Date();
  const iso = today.toISOString().slice(0, 10);
  localStorage.setItem(BACKUP_DATE_KEY, iso);
  renderBackupDate();
});

// ==================== RENDERIZAÇÃO DOS NÓS ====================
function renderProjectNodes() {
  projectNodesLayer.innerHTML = "";
  PROJECTS.forEach((proj) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "project-node glass-panel";
    btn.dataset.slot = proj.slot;
    btn.dataset.id = proj.id;
    btn.innerHTML = `
      <div class="project-node__top">
        <span class="project-node__icon" aria-hidden="true">${proj.icon}</span>
        <span class="project-node__tag">${proj.category}</span>
      </div>
      <h3 class="project-node__title">${proj.title}</h3>
      <p class="project-node__desc">${proj.description}</p>
      <div class="project-node__footer">
        <span class="mono">${proj.folder}/</span>
        <span>Abrir detalhes →</span>
      </div>
    `;
    btn.addEventListener("click", () => openProjectDrawer(proj));
    projectNodesLayer.appendChild(btn);
  });
  requestAnimationFrame(desenharConexoes);
}

// ==================== CONEXÕES SVG DINÂMICAS ====================
function desenharConexoes() {
  if (appShell.classList.contains("hidden")) return;

  const stageRect = neuralStage.getBoundingClientRect();
  if (stageRect.width === 0 || stageRect.height === 0) return;

  neuralSvg.setAttribute("viewBox", `0 0 ${stageRect.width} ${stageRect.height}`);
  neuralSvg.innerHTML = `
    <defs>
      <linearGradient id="neuralGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${stageRect.width}" y2="${stageRect.height}">
        <stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.8" />
        <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.65" />
      </linearGradient>
    </defs>
  `;

  const coreRect = coreNode.getBoundingClientRect();
  const cx = coreRect.left - stageRect.left + coreRect.width / 2;
  const cy = coreRect.top - stageRect.top + coreRect.height / 2;
  const coreRadius = coreRect.width / 2;

  const nodes = Array.from(projectNodesLayer.querySelectorAll(".project-node"))
    .filter((node) => node.offsetParent !== null);

  nodes.forEach((node, idx) => {
    const nr = node.getBoundingClientRect();
    const nx = nr.left - stageRect.left + nr.width / 2;
    const ny = nr.top - stageRect.top + nr.height / 2;

    const dx = nx - cx;
    const dy = ny - cy;
    const theta = Math.atan2(dy, dx);

    // Ponto de saída na borda do círculo central
    const startX = cx + Math.cos(theta) * coreRadius;
    const startY = cy + Math.sin(theta) * coreRadius;

    // Ponto de chegada na borda mais próxima do card
    const hw = nr.width / 2;
    const hh = nr.height / 2;
    const tx = Math.abs(dx) > 0.001 ? hw / Math.abs(dx) : Infinity;
    const ty = Math.abs(dy) > 0.001 ? hh / Math.abs(dy) : Infinity;
    const t = Math.min(tx, ty);
    const endX = nx - dx * t;
    const endY = ny - dy * t;

    const spanX = endX - startX;
    const spanY = endY - startY;
    const c1x = startX + spanX * 0.45;
    const c1y = startY + (Math.abs(spanX) < 12 ? spanY * 0.35 : 0);
    const c2x = endX - spanX * 0.45;
    const c2y = endY - (Math.abs(spanX) < 12 ? spanY * 0.35 : 0);

    const d = `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`;

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "url(#neuralGrad)");
    path.setAttribute("stroke-width", "1.75");
    path.setAttribute("stroke-dasharray", "6 5");
    neuralSvg.appendChild(path);

    // Pontinho de conexão na borda do card
    const anchor = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    anchor.setAttribute("cx", endX.toFixed(1));
    anchor.setAttribute("cy", endY.toFixed(1));
    anchor.setAttribute("r", "3.5");
    anchor.setAttribute("fill", "#38bdf8");
    anchor.setAttribute("opacity", "0.85");
    neuralSvg.appendChild(anchor);

    // Ponto luminoso viajando pela conexão
    const pulse = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    pulse.setAttribute("r", "3.2");
    pulse.setAttribute("fill", "#5eead4");

    const anim = document.createElementNS("http://www.w3.org/2000/svg", "animateMotion");
    anim.setAttribute("dur", `${3.2 + idx * 0.55}s`);
    anim.setAttribute("repeatCount", "indefinite");
    anim.setAttribute("path", d);
    pulse.appendChild(anim);
    neuralSvg.appendChild(pulse);
  });
}

window.addEventListener("load", () => {
  requestAnimationFrame(desenharConexoes);
});

window.addEventListener("resize", () => {
  requestAnimationFrame(desenharConexoes);
});

new MutationObserver(() => {
  requestAnimationFrame(desenharConexoes);
}).observe(projectNodesLayer, { childList: true });

// ==================== DRAWER DE DETALHES ====================
function getChecklistState() {
  try {
    return JSON.parse(localStorage.getItem(CHECKLIST_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveChecklistState(state) {
  localStorage.setItem(CHECKLIST_KEY, JSON.stringify(state));
}

function openProjectDrawer(proj) {
  drawerCategory.textContent = proj.category;
  drawerTitle.textContent = `${proj.icon} ${proj.title}`;

  const checklistState = getChecklistState();

  drawerBody.innerHTML = `
    <section class="drawer-section">
      <h3>Descrição &amp; Stack</h3>
      <p>${proj.description}</p>
      <div class="stack-list">
        ${proj.stack.map((tech) => `<span class="stack-chip">${tech}</span>`).join("")}
      </div>
    </section>

    <section class="drawer-section">
      <h3>Links do Projeto</h3>
      <div class="drawer-actions">
        <a href="${proj.siteUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary">
          Abrir Site (Pages)
        </a>
        <a href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn-ghost">
          Repositório GitHub
        </a>
      </div>
    </section>

    <section class="drawer-section">
      <h3>Como Rodar / Restaurar em Outro PC</h3>
      <ol class="restore-steps">
        ${proj.restoreSteps.map((step) => `<li>${step}</li>`).join("")}
      </ol>
    </section>

    <section class="drawer-section">
      <h3>Checklist de Backup (Fora do GitHub)</h3>
      <div class="checklist">
        ${proj.backupChecklist
          .map((item, i) => {
            const key = `${proj.id}_${i}`;
            const checked = Boolean(checklistState[key]);
            return `
              <label class="check-item ${checked ? "checked" : ""}">
                <input type="checkbox" data-check-key="${key}" ${checked ? "checked" : ""} />
                <span>${item}</span>
              </label>
            `;
          })
          .join("")}
      </div>
    </section>
  `;

  drawerBody.querySelectorAll("input[type='checkbox']").forEach((checkbox) => {
    checkbox.addEventListener("change", (e) => {
      const state = getChecklistState();
      const key = e.target.dataset.checkKey;
      state[key] = e.target.checked;
      saveChecklistState(state);
      e.target.closest(".check-item").classList.toggle("checked", e.target.checked);
    });
  });

  showDrawer();
}

function openCoreDrawer() {
  drawerCategory.textContent = "NÚCLEO CENTRAL";
  drawerTitle.textContent = "🧠 Cérebro de Operação";

  drawerBody.innerHTML = `
    <section class="drawer-section">
      <h3>Visão Geral do Ecossistema</h3>
      <p>
        Este painel centraliza links, documentação de restauração e checklists de backup dos
        <strong>${PROJECTS.length} projetos</strong> reunidos na pasta <span class="mono">BRAIN</span>.
        Nenhum código pesado ou credencial sensível fica armazenado aqui.
      </p>
    </section>

    <section class="drawer-section">
      <h3>Rotina de Backup na Nuvem</h3>
      <ol class="restore-steps">
        <li>Na raiz da pasta <span class="mono">BRAIN</span>, dê dois cliques em <span class="mono">INICIAR-BACKUP.bat</span>.</li>
        <li>Escolha <strong>[1] Backup COMPLETO</strong> ou <strong>[2] Backup INDIVIDUAL</strong>.</li>
        <li>O arquivo <span class="mono">Backup-BRAIN-AAAA-MM-DD.zip</span> ignora pastas pesadas como <span class="mono">node_modules</span> e <span class="mono">.git</span>.</li>
        <li>Envie ou sincronize o <span class="mono">.zip</span> gerado para o seu <strong>Google Drive</strong> e clique em <strong>↻</strong> no topo para registrar a data.</li>
      </ol>
    </section>

    <section class="drawer-section">
      <h3>Restauração Completa em Novo PC</h3>
      <ol class="restore-steps">
        <li>Baixe o último <span class="mono">Backup-BRAIN-AAAA-MM-DD.zip</span> do Google Drive e extraia na Área de Trabalho.</li>
        <li>Instale Git, PowerShell / VS Code conforme necessidade de cada projeto.</li>
        <li>Abra cada projeto clicando nos nós ao redor para seguir seu guia específico.</li>
      </ol>
    </section>
  `;

  showDrawer();
}

function showDrawer() {
  drawerBackdrop.classList.remove("hidden");
  detailDrawer.classList.remove("hidden");
  closeDrawerBtn.focus();
}

function closeDrawer() {
  drawerBackdrop.classList.add("hidden");
  detailDrawer.classList.add("hidden");
}

coreNode.addEventListener("click", openCoreDrawer);
closeDrawerBtn.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !detailDrawer.classList.contains("hidden")) {
    closeDrawer();
  }
});

// ==================== INICIALIZAÇÃO ====================
if (sessionStorage.getItem(SESSION_KEY) === "1") {
  unlockApp();
}
