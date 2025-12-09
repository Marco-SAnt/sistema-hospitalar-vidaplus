// ===== DADOS SIMULADOS (como se fosse o backend) =====
let usuarioAtual = null;

let pacientes = [
  {
    nome: "Maria Silva",
    cpf: "111.222.333-44",
    dataNascimento: "1990-05-10",
    telefone: "(21) 99999-0000",
    email: "maria@example.com",
    ultimaConsulta: "2025-12-01T10:00"
  },
  {
    nome: "João Souza",
    cpf: "555.666.777-88",
    dataNascimento: "1985-09-25",
    telefone: "(21) 98888-1111",
    email: "joao@example.com",
    ultimaConsulta: "2025-11-28T15:30"
  }
];

let profissionais = [
  {
    nome: "Dr. Carlos Lima",
    especialidade: "Cardiologia",
    tipo: "Médico",
    agenda: "Seg a Sex - 08h às 14h"
  },
  {
    nome: "Enf. Ana Rocha",
    especialidade: "Enfermagem",
    tipo: "Enfermeiro",
    agenda: "Plantões 12x36"
  }
];

let atendimentos = [
  {
    paciente: "Maria Silva",
    profissional: "Dr. Carlos Lima",
    tipo: "Consulta",
    dataHora: "2025-12-01T10:00",
    modo: "Presencial"
  },
  {
    paciente: "João Souza",
    profissional: "Enf. Ana Rocha",
    tipo: "Avaliação",
    dataHora: "2025-11-28T15:30",
    modo: "Teleconsulta"
  }
];

let teleconsultas = [
  {
    paciente: "Maria Silva",
    profissional: "Dr. Carlos Lima",
    dataHora: "2025-12-10T09:00",
    status: "Agendada"
  }
];

let leitos = {
  total: 40,
  ocupados: 22
};

let relatorioFinanceiro = {
  faturamento: 180000,
  custos: 120000
};

let suprimentos = [
  { item: "Luvas descartáveis", estoque: 150, alerta: "Normal" },
  { item: "Máscaras cirúrgicas", estoque: 40, alerta: "Atenção" },
  { item: "Soro fisiológico 0,9%", estoque: 10, alerta: "Crítico" }
];

let logs = [
  {
    dataHora: "2025-12-08T09:00",
    usuario: "admin@hospital.com",
    acao: "LOGIN",
    detalhes: "Acesso realizado com sucesso."
  },
  {
    dataHora: "2025-12-08T09:10",
    usuario: "admin@hospital.com",
    acao: "CADASTRO",
    detalhes: "Novo paciente cadastrado: Maria Silva."
  }
];

// ===== ELEMENTOS BÁSICOS =====
const loginScreen = document.getElementById("login-screen");
const app = document.getElementById("app");
const userRoleLabel = document.getElementById("user-role-label");
const btnLogout = document.getElementById("btn-logout");

const menuButtons = document.querySelectorAll(".menu-item");
const sections = document.querySelectorAll(".section");
const sectionTitle = document.getElementById("section-title");

// Dashboard elementos
const cardPacientes = document.getElementById("card-pacientes");
const cardProfissionais = document.getElementById("card-profissionais");
const cardConsultas = document.getElementById("card-consultas");
const cardLeitos = document.getElementById("card-leitos");
const tabelaAtendimentos = document.getElementById("tabela-atendimentos");

// Pacientes
const tabelaPacientes = document.getElementById("tabela-pacientes");
const filtroPacientes = document.getElementById("filtro-pacientes");
const btnNovoPaciente = document.getElementById("btn-novo-paciente");
const modalPaciente = document.getElementById("modal-paciente");
const formPaciente = document.getElementById("form-paciente");
const btnFecharModalPaciente = document.getElementById("fechar-modal-paciente");
const btnCancelarPaciente = document.getElementById("cancelar-paciente");

// Profissionais
const tabelaProfissionais = document.getElementById("tabela-profissionais");
const btnNovoProfissional = document.getElementById("btn-novo-profissional");
const modalProfissional = document.getElementById("modal-profissional");
const formProfissional = document.getElementById("form-profissional");
const btnFecharModalProfissional = document.getElementById(
  "fechar-modal-profissional"
);
const btnCancelarProfissional = document.getElementById(
  "cancelar-profissional"
);

// Administração
const cardLeitosTotais = document.getElementById("card-leitos-totais");
const cardLeitosOcupados = document.getElementById("card-leitos-ocupados");
const cardTaxaOcupacao = document.getElementById("card-tax-ocupacao");
const relFaturamento = document.getElementById("rel-faturamento");
const relCustos = document.getElementById("rel-custos");
const relResultado = document.getElementById("rel-resultado");
const tabelaSuprimentos = document.getElementById("tabela-suprimentos");

// Telemedicina
const tabelaTelemedicina = document.getElementById("tabela-telemedicina");
const btnNovaTeleconsulta = document.getElementById("btn-nova-teleconsulta");

// Segurança
const tabelaLogs = document.getElementById("tabela-logs");

// ===== LOGIN SIMPLES =====
const loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("login-email").value.trim();
  const senha = document.getElementById("login-senha").value.trim();
  const perfil = document.getElementById("login-perfil").value;

  if (!email || !senha || !perfil) {
    alert("Preencha e-mail, senha e selecione um perfil.");
    return;
  }

  // Aqui seria feita a validação real com o backend
  usuarioAtual = { email, perfil };

  registrarLog("LOGIN", `Usuário ${email} logou como ${perfil}.`);

  // Atualiza UI
  loginScreen.style.display = "none";
  app.style.display = "flex";
  app.setAttribute("aria-hidden", "false");

  userRoleLabel.textContent = perfil.toUpperCase();
  aplicarPermissoes(perfil);
  atualizarTudo();
});

btnLogout.addEventListener("click", () => {
  if (usuarioAtual) {
    registrarLog("LOGOUT", `Usuário ${usuarioAtual.email} saiu do sistema.`);
  }
  usuarioAtual = null;

  app.style.display = "none";
  app.setAttribute("aria-hidden", "true");
  loginScreen.style.display = "flex";
});

// ===== CONTROLE DE ACESSO POR PERFIL (front) =====
function aplicarPermissoes(perfil) {
  // Mostra tudo por padrão
  menuButtons.forEach((btn) => (btn.style.display = "block"));

  if (perfil === "paciente") {
    // Paciente vê Dashboard, Pacientes (como histórico próprio) e Telemedicina
    esconderSecoesExceto(["dashboard", "pacientes", "telemedicina"]);
  } else if (perfil === "profissional") {
    // Profissional vê quase tudo, menos Administração financeira
    esconderSecoesExceto([
      "dashboard",
      "pacientes",
      "profissionais",
      "telemedicina",
      "seguranca"
    ]);
  } else if (perfil === "admin") {
    // Admin vê tudo
    esconderSecoesExceto([
      "dashboard",
      "pacientes",
      "profissionais",
      "administracao",
      "telemedicina",
      "seguranca"
    ]);
  }
}

function esconderSecoesExceto(listaIds) {
  menuButtons.forEach((btn) => {
    const sec = btn.dataset.section;
    if (sec && !listaIds.includes(sec)) {
      btn.style.display = "none";
    }
  });

  // Garante que o dashboard seja o padrão
  ativarSecao("dashboard");
}

// ===== NAVEGAÇÃO ENTRE SEÇÕES =====
menuButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.section;
    ativarSecao(target);
  });
});

function ativarSecao(idSection) {
  menuButtons.forEach((b) => b.classList.remove("active"));
  sections.forEach((sec) => {
    sec.classList.toggle("active", sec.id === idSection);
  });

  const btnAtivo = [...menuButtons].find(
    (b) => b.dataset.section === idSection
  );
  if (btnAtivo) {
    btnAtivo.classList.add("active");
    sectionTitle.textContent = btnAtivo.textContent.trim();
  }
}

// ===== DASHBOARD =====
function atualizarDashboard() {
  cardPacientes.textContent = pacientes.length;
  cardProfissionais.textContent = profissionais.length;
  cardConsultas.textContent = atendimentos.length;
  cardLeitos.textContent = leitos.ocupados;

  tabelaAtendimentos.innerHTML = "";
  atendimentos.forEach((at) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${at.paciente}</td>
      <td>${at.profissional}</td>
      <td>${at.tipo}</td>
      <td>${formatarDataHoraBR(at.dataHora)}</td>
      <td>${at.modo}</td>
    `;
    tabelaAtendimentos.appendChild(tr);
  });
}

// ===== PACIENTES =====
function renderPacientes(lista = pacientes) {
  tabelaPacientes.innerHTML = "";
  lista.forEach((p, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.nome}</td>
      <td>${p.cpf}</td>
      <td>${formatarDataBR(p.dataNascimento)}</td>
      <td>${p.telefone || "-"}</td>
      <td>${p.ultimaConsulta ? formatarDataHoraBR(p.ultimaConsulta) : "-"}</td>
      <td>
        <button class="btn-secondary btn-sm" data-index="${index}">
          Remover
        </button>
      </td>
    `;
    tabelaPacientes.appendChild(tr);
  });

  tabelaPacientes.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = btn.dataset.index;
      const removido = pacientes[index];
      pacientes.splice(index, 1);
      registrarLog(
        "EXCLUSAO_PACIENTE",
        `Paciente removido: ${removido.nome} (${removido.cpf})`
      );
      atualizarTudo();
    });
  });
}

filtroPacientes.addEventListener("input", () => {
  const termo = filtroPacientes.value.toLowerCase();
  const filtrados = pacientes.filter((p) => {
    return (
      p.nome.toLowerCase().includes(termo) ||
      p.cpf.toLowerCase().includes(termo)
    );
  });
  renderPacientes(filtrados);
});

// Modal Paciente
btnNovoPaciente.addEventListener("click", () => abrirModal(modalPaciente));
btnFecharModalPaciente.addEventListener("click", () => fecharModal(modalPaciente));
btnCancelarPaciente.addEventListener("click", () => fecharModal(modalPaciente));

modalPaciente.addEventListener("click", (e) => {
  if (e.target === modalPaciente) fecharModal(modalPaciente);
});

formPaciente.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = document.getElementById("pac-nome").value.trim();
  const cpf = document.getElementById("pac-cpf").value.trim();
  const dataNascimento = document.getElementById("pac-data-nasc").value;
  const telefone = document.getElementById("pac-telefone").value.trim();
  const email = document.getElementById("pac-email").value.trim();
  const observacoes = document.getElementById("pac-observacoes").value.trim();

  if (!nome || !cpf || !dataNascimento) {
    alert("Preencha pelo menos Nome, CPF e Data de nascimento.");
    return;
  }

  pacientes.push({
    nome,
    cpf,
    dataNascimento,
    telefone,
    email,
    observacoes,
    ultimaConsulta: null
  });

  registrarLog("CADASTRO_PACIENTE", `Novo paciente: ${nome} (${cpf}).`);

  formPaciente.reset();
  fecharModal(modalPaciente);
  atualizarTudo();
});

// ===== PROFISSIONAIS =====
function renderProfissionais() {
  tabelaProfissionais.innerHTML = "";
  profissionais.forEach((prof, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${prof.nome}</td>
      <td>${prof.especialidade}</td>
      <td>${prof.tipo}</td>
      <td>${prof.agenda}</td>
      <td>
        <button class="btn-secondary btn-sm" data-index="${index}">
          Remover
        </button>
      </td>
    `;
    tabelaProfissionais.appendChild(tr);
  });

  tabelaProfissionais.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = btn.dataset.index;
      const removido = profissionais[index];
      profissionais.splice(index, 1);
      registrarLog(
        "EXCLUSAO_PROFISSIONAL",
        `Profissional removido: ${removido.nome}`
      );
      atualizarTudo();
    });
  });
}

btnNovoProfissional.addEventListener("click", () =>
  abrirModal(modalProfissional)
);
btnFecharModalProfissional.addEventListener("click", () =>
  fecharModal(modalProfissional)
);
btnCancelarProfissional.addEventListener("click", () =>
  fecharModal(modalProfissional)
);

modalProfissional.addEventListener("click", (e) => {
  if (e.target === modalProfissional) fecharModal(modalProfissional);
});

formProfissional.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = document.getElementById("prof-nome").value.trim();
  const especialidade = document.getElementById("prof-espec").value.trim();
  const tipo = document.getElementById("prof-tipo").value;

  if (!nome || !especialidade || !tipo) {
    alert("Preencha todos os campos.");
    return;
  }

  profissionais.push({
    nome,
    especialidade,
    tipo,
    agenda: "Agenda a definir"
  });

  registrarLog(
    "CADASTRO_PROFISSIONAL",
    `Novo profissional: ${nome} (${tipo} - ${especialidade}).`
  );

  formProfissional.reset();
  fecharModal(modalProfissional);
  atualizarTudo();
});

// ===== ADMINISTRAÇÃO =====
function atualizarAdministracao() {
  cardLeitosTotais.textContent = leitos.total;
  cardLeitosOcupados.textContent = leitos.ocupados;

  const taxa = leitos.total ? (leitos.ocupados / leitos.total) * 100 : 0;
  cardTaxaOcupacao.textContent = `${taxa.toFixed(1)}%`;

  relFaturamento.textContent = formatarMoeda(relatorioFinanceiro.faturamento);
  relCustos.textContent = formatarMoeda(relatorioFinanceiro.custos);
  const resultado = relatorioFinanceiro.faturamento - relatorioFinanceiro.custos;
  relResultado.textContent = formatarMoeda(resultado);

  tabelaSuprimentos.innerHTML = "";
  suprimentos.forEach((s) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${s.item}</td>
      <td>${s.estoque}</td>
      <td>${s.alerta}</td>
    `;
    tabelaSuprimentos.appendChild(tr);
  });
}

// ===== TELEMEDICINA =====
function renderTelemedicina() {
  tabelaTelemedicina.innerHTML = "";
  teleconsultas.forEach((tc, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${tc.paciente}</td>
      <td>${tc.profissional}</td>
      <td>${formatarDataHoraBR(tc.dataHora)}</td>
      <td>${tc.status}</td>
      <td>
        <button class="btn-primary btn-sm" data-acao="iniciar" data-index="${index}">
          Iniciar Vídeo
        </button>
      </td>
    `;
    tabelaTelemedicina.appendChild(tr);
  });

  tabelaTelemedicina.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = btn.dataset.index;
      const tc = teleconsultas[index];
      alert(
        `Simulação de teleconsulta por vídeo entre ${tc.paciente} e ${tc.profissional}.`
      );
      registrarLog(
        "TELECONSULTA_INICIADA",
        `Teleconsulta iniciada: ${tc.paciente} com ${tc.profissional}.`
      );
    });
  });
}

btnNovaTeleconsulta.addEventListener("click", () => {
  if (!pacientes.length || !profissionais.length) {
    alert("É necessário ter pacientes e profissionais cadastrados.");
    return;
  }

  const pac = pacientes[0].nome;
  const prof = profissionais[0].nome;
  const agora = new Date();
  const daqui30 = new Date(agora.getTime() + 30 * 60000);

  teleconsultas.push({
    paciente: pac,
    profissional: prof,
    dataHora: daqui30.toISOString().slice(0, 16),
    status: "Agendada"
  });

  registrarLog(
    "TELECONSULTA_AGENDADA",
    `Teleconsulta agendada: ${pac} com ${prof}.`
  );

  atualizarTudo();
});

// ===== SEGURANÇA & LOGS =====
function registrarLog(acao, detalhes) {
  const agora = new Date().toISOString().slice(0, 16);
  logs.unshift({
    dataHora: agora,
    usuario: usuarioAtual ? usuarioAtual.email : "sistema",
    acao,
    detalhes
  });
  renderLogs();
}

function renderLogs() {
  tabelaLogs.innerHTML = "";
  logs.forEach((log) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${formatarDataHoraBR(log.dataHora)}</td>
      <td>${log.usuario}</td>
      <td>${log.acao}</td>
      <td>${log.detalhes}</td>
    `;
    tabelaLogs.appendChild(tr);
  });
}

// ===== FUNÇÕES UTIL =====
function abrirModal(modal) {
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}

function fecharModal(modal) {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

function formatarDataBR(iso) {
  if (!iso) return "-";
  const [ano, mes, dia] = iso.split("-");
  return `${dia}/${mes}/${ano}`;
}

function formatarDataHoraBR(iso) {
  if (!iso) return "-";
  const [data, hora] = iso.split("T");
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano} ${hora}`;
}

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

// Atualização geral
function atualizarTudo() {
  atualizarDashboard();
  renderPacientes();
  renderProfissionais();
  atualizarAdministracao();
  renderTelemedicina();
  renderLogs();
}

// Inicialização (somente dados de exemplo, login ainda não feito)
atualizarTudo();
