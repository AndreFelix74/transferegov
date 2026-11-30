/* =====================================================================
   Cozinha Solidária — camada compartilhada de dados SICONV
   Código em inglês; nomes de colunas/abas e valores de domínio em PT.
   ===================================================================== */

/* --- 1. Constants & URLs --- */

const SHEET_ID = "1sS6T-EbMOtlIXRbY5OAgZtzb9nde9MnNAkWmfP4ruYc";
const GID = "307493429"; // aba view_convenio
const CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&gid=${GID}`;

const GID_SOLICITACAO_RENDIMENTO = "1677659110"; // aba solicitacao_rendimento_aplicacao
const CSV_URL_SOLICITACAO_RENDIMENTO =
  `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&gid=${GID_SOLICITACAO_RENDIMENTO}`;

const GID_SIG_PCS = "1768843796"; // aba SIG_PCS (atribuição técnico ↔ convênio)
const CSV_URL_SIG_PCS =
  `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&gid=${GID_SIG_PCS}&headers=1`;
const SHEET_URL_SIG_PCS =
  `https://docs.google.com/spreadsheets/d/${SHEET_ID}/edit#gid=${GID_SIG_PCS}`;

/** Abas de carga da equipe (cabeçalho na linha 1). */
const CSV_URL_TECNICAS = `${csvUrlForSheet("Tecnicas")}&headers=1`;
const CSV_URL_PARAMETROS_CARGA = `${csvUrlForSheet("Parametros_Carga")}&headers=1`;
// Sem gid conhecido da aba Parametros_Carga: abre a planilha; informe o gid aqui para abrir direto na aba.
const SHEET_URL_PARAMETROS_CARGA = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/edit`;

/** Tolerância da faixa de equilíbrio do índice de carga (±10%). */
const LOAD_TOLERANCE = 0.10;

const CSV_URL_PAGAMENTO =
  `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent("pagamento")}`;
const CSV_URL_PAGAMENTO_TRIBUTO =
  `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent("pagamento_tributo")}`;
const CSV_URL_VIEW_PAGAMENTO =
  `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent("view_pagamento")}`;
const CSV_URL_VIEW_PLANO_APLICACAO =
  `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent("view_plano_aplicacao_detalhado")}`;
const CSV_URL_COZINHA =
  `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent("COZINHA")}`;
const CSV_URL_ATIVIDADES_COZINHAS =
  `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent("atividades_cozinhas")}`;

/** Aba EG-x-CS (código/nome da Entidade Gestora ↔ Código da Cozinha). */
const GID_EG_X_CS = "2076063492";
const CSV_URL_EG_X_CS =
  `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&gid=${GID_EG_X_CS}&headers=1`;

const PROPOSTA_DETAIL_URL =
  "https://discricionarias.transferegov.sistema.gov.br/voluntarias/ConsultarProposta/ResultadoDaConsultaDePropostaDetalharProposta.do?idProposta=";
const ITEM_PAD_DETAIL_URL =
  "https://discricionarias.transferegov.sistema.gov.br/voluntarias/DetalharBensProposta/ListarBensDetalhar.do?id=";

const APPROVED_YIELD_STATUS = "PT Ajustado e Aprovado";
const VALID_UF = /^[A-Z]{2}$/;

/** Regra de negócio: SIT_PROPOSTA de propostas sem convênio exibidas como "em formalização". */
const PROPOSAL_STATUSES_IN_FORMALIZATION = [
  "Proposta/Plano de Trabalho em Complementação",
  "Proposta/Plano de Trabalho Aprovados",
];

/** Mapeamento lógico → cabeçalho SICONV na view_convenio. */
const CONVENIO_COLUMNS = {
  proposalId: "ID_PROPOSTA",
  proponent: "NM_PROPONENTE",
  modality: "MODALIDADE",
  convenioNumber: "NR_CONVENIO",
  processNumber: "NR_PROCESSO",
  status: "SIT_CONVENIO",
  vigencyStart: "DIA_INIC_VIGENC_CONV",
  vigencyEnd: "DIA_FIM_VIGENC_CONV",
  committedValue: "VL_EMPENHADO_CONV",
  proposalGlobalValue: "VL_GLOBAL_PROP",
  yieldBalance: "VL_RENDIMENTO_APLICACAO",
  accountBalance: "VL_SALDO_CONTA",
  convenioGlobalValue: "VL_GLOBAL_CONV",
  disbursedValue: "VL_DESEMBOLSADO_CONV",
};

/** Mapeamento lógico → cabeçalho da aba SIG_PCS (comparado sem espaços nas extremidades). */
const SIG_PCS_COLUMNS = {
  convenio: "Nº TransfereGov",
  technician: "Técnico Responsável",
  egCode: "Código da EG",
  kitchenQuantity: "Quantidade de cozinhas",
  legalRepresentative: "Representante Legal da EG",
  legalRepresentativePhone: "Telefone - Representante Legal da EG",
  legalRepresentativeEmail: "E-mail - Representante Legal da EG",
  focalPoint: "Ponto focal na parceria",
  focalPointPhone: "Telefone - Ponto focal na parceria",
  focalPointEmail: "E-mail - Ponto focal na parceria",
  egAddress: "Endereço da EG",
  proposal: "Proposta",
  sei: "SEI",
};

const BRAND_COLORS = {
  laranja: "#e45946",
  roxo: "#69438c",
  amarelo: "#ff9c00",
  verde: "#317c5d",
};

const BRAND_PALETTE = [
  BRAND_COLORS.laranja,
  BRAND_COLORS.roxo,
  BRAND_COLORS.amarelo,
  BRAND_COLORS.verde,
  "#355e7a",
  "#a42627",
  "#0c6642",
];

const CHART_CYCLE_COLORS = [
  BRAND_COLORS.roxo,
  BRAND_COLORS.verde,
  BRAND_COLORS.amarelo,
  BRAND_COLORS.laranja,
  "#8a7a9b",
  "#5f9c82",
];

/* --- 2. CSV loading --- */

function csvUrlForGid(gid) {
  return `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&gid=${gid}`;
}

function csvUrlForSheet(sheetName) {
  return `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`;
}

function parseCsv(url, { header = true } = {}) {
  return new Promise((resolve, reject) => {
    Papa.parse(url, {
      download: true,
      header,
      skipEmptyLines: true,
      complete: (result) => resolve(result.data || []),
      error: reject,
    });
  });
}

async function loadSheets(sheetConfig, onProgress) {
  const data = {};
  let done = 0;
  await Promise.all(sheetConfig.map(async ({ key, sheet }) => {
    let rows = await parseCsv(csvUrlForSheet(sheet));
    if (sheet === "meta_carga") {
      const expected = ["executado_em", "data_carga_siconv", "total_convenios"];
      if (!rows.length || !expected.every((col) => col in rows[0])) rows = [];
    }
    data[key] = rows;
    done += 1;
    if (onProgress) onProgress(sheet, done, sheetConfig.length);
  }));
  return data;
}

function sumByConvenio(rows, valueColumn) {
  const map = Object.create(null);
  for (const row of rows) {
    const nr = String(row.NR_CONVENIO || "").trim();
    if (!nr) continue;
    map[nr] = (map[nr] || 0) + parseNum(row[valueColumn]);
  }
  return map;
}

function buildValorExecutadoMap(pagamentos, tributos) {
  const pagamentosPorConvenio = sumByConvenio(pagamentos, "VL_PAGO");
  const tributosPorConvenio = sumByConvenio(tributos, "VL_PAG_TRIBUTOS");
  const map = Object.create(null);
  const keys = new Set([
    ...Object.keys(pagamentosPorConvenio),
    ...Object.keys(tributosPorConvenio),
  ]);
  for (const nr of keys) {
    map[nr] = (pagamentosPorConvenio[nr] || 0) + (tributosPorConvenio[nr] || 0);
  }
  return map;
}

function loadValorExecutadoMap() {
  return Promise.all([
    parseCsv(CSV_URL_PAGAMENTO),
    parseCsv(CSV_URL_PAGAMENTO_TRIBUTO),
  ]).then(([pagamentos, tributos]) => buildValorExecutadoMap(pagamentos, tributos));
}

function loadConveniosWithExecutedValue({ filterFormalized = false } = {}) {
  return Promise.all([
    parseCsv(CSV_URL),
    loadValorExecutadoMap(),
  ]).then(([convenios, executedValueByConvenio]) => {
    let rows = convenios || [];
    if (filterFormalized) {
      rows = rows.filter((r) =>
        String(r.NR_CONVENIO || "").trim() !== ""
        && String(r.SIT_CONVENIO || "").trim() !== "Proposta/Plano de Trabalho Aprovado",
      );
    }
    return { convenios: rows, executedValueByConvenio };
  });
}

/* --- 3. Parsing & formatting --- */

function parseNum(value) {
  const n = parseFloat(value);
  return Number.isNaN(n) ? 0 : n;
}

/**
 * NR_PROCESSO (Processo SEI) é texto. Planilhas às vezes exportam como
 * notação científica (ex.: 7.10001E+16); reexpande para dígitos sem usar Number.
 * A máscara do SEI (71000.033500/2026-13) também vira só dígitos.
 */
function normalizeProcessNumber(value) {
  const raw = String(value ?? "").trim();
  if (!raw || raw === "—") return "—";
  if (/^\d+$/.test(raw)) return raw;
  if (/^\d{5}\.\d{6}\/\d{4}-\d{2}$/.test(raw)) return raw.replace(/\D/g, "");

  const sci = raw.match(/^([+-]?)(\d+)(?:\.(\d+))?[eE]([+-]?\d+)$/);
  if (!sci) return raw;

  const sign = sci[1] === "-" ? "-" : "";
  const digits = `${sci[2]}${sci[3] || ""}`.replace(/^0+(?=\d)/, "");
  const exp = Number(sci[4]);
  const pointIndex = sci[2].length;
  const newPoint = pointIndex + exp;

  let expanded;
  if (newPoint <= 0) {
    expanded = `0.${"0".repeat(-newPoint)}${digits}`;
  } else if (newPoint >= digits.length) {
    expanded = `${digits}${"0".repeat(newPoint - digits.length)}`;
  } else {
    expanded = `${digits.slice(0, newPoint)}.${digits.slice(newPoint)}`;
  }
  return `${sign}${expanded}`;
}

function parseDate(value) {
  if (!value) return null;
  const text = String(value).trim();
  if (!text) return null;
  const iso = /^\d{4}-\d{2}-\d{2}$/.test(text) ? `${text}T00:00:00` : text;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : d;
}

function parseDateParts(str) {
  if (!str) return null;
  const s = String(str).trim();
  let m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) return { d: +m[3], mo: +m[2], y: +m[1], raw: str };
  m = s.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (!m) return null;
  return { d: +m[1], mo: +m[2], y: +m[3], raw: str };
}

function formatDate(value) {
  if (value instanceof Date) {
    return value.toLocaleDateString("pt-BR");
  }
  const p = parseDateParts(value);
  if (!p) return value || "—";
  return `${String(p.d).padStart(2, "0")}/${String(p.mo).padStart(2, "0")}/${p.y}`;
}

function dateSortKey(str) {
  const p = parseDateParts(str);
  if (!p) return 0;
  return p.y * 10000 + p.mo * 100 + p.d;
}

function formatBRL(value) {
  return (value || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

function formatBRLCompact(value) {
  const n = (value || 0) / 1_000_000;
  return `${n.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}M`;
}

function formatDecimal(value, { decimals = 0 } = {}) {
  return (value || 0).toLocaleString(navigator.language || "pt-BR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/** Formata dígitos como CNPJ: 00.000.000/0000-00 (preenche zeros à esquerda se faltar). */
function formatCnpj(value) {
  const digits = String(value ?? "").replace(/\D/g, "");
  if (!digits) return "—";
  const padded = digits.padStart(14, "0").slice(-14);
  return `${padded.slice(0, 2)}.${padded.slice(2, 5)}.${padded.slice(5, 8)}/${padded.slice(8, 12)}-${padded.slice(12)}`;
}

/** Normaliza e-mail para minúsculas. */
function formatEmail(value) {
  return String(value ?? "").trim().toLowerCase();
}

function escapeHtml(text) {
  return String(text ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatPercentBar(value, color) {
  if (value === null || Number.isNaN(value)) {
    return `<span style="color:var(--tinta-suave)">—</span>`;
  }
  const clamped = Math.min(100, Math.max(0, value));
  return `
    <div class="barra-percentual">
      <div class="trilho"><div class="preenchimento" style="width:${clamped.toFixed(0)}%; background:${color}"></div></div>
      <span class="texto mono">${clamped.toFixed(0)}%</span>
    </div>`;
}

function formatDeadlineStamp(row) {
  const { band, daysRemaining } = row;
  if (daysRemaining === null) return `<span class="badge-situacao">sem data de vigência</span>`;
  return `<span class="carimbo ${band.key}"><span class="dias">${daysRemaining}d</span></span>`;
}

/* --- 4. view_convenio domain --- */

function getInstrumentCategory(row) {
  if ((row.MODALIDADE || "").trim().toUpperCase() === "TERMO DE FOMENTO") return "Fomento";
  const ano = (row.ANO_PROP || "").trim();
  return ano ? `Edital ${ano}` : "Sem ano informado";
}

function sortInstrumentCategories(categories) {
  return [...categories].sort((a, b) => {
    if (a === "Fomento") return 1;
    if (b === "Fomento") return -1;
    return a.localeCompare(b, "pt-BR");
  });
}

function daysBetween(dateA, dateB) {
  const MS_PER_DAY = 1000 * 60 * 60 * 24;
  return Math.round((dateA.getTime() - dateB.getTime()) / MS_PER_DAY);
}

function executionUrgencyBand(daysRemaining) {
  if (daysRemaining === null) return { key: "indefinido", label: "sem prazo", color: "var(--tinta-suave)" };
  if (daysRemaining < 30) return { key: "urgente", label: "< 30 dias", color: BRAND_COLORS.laranja };
  if (daysRemaining < 90) return { key: "alerta", label: "30–90 dias", color: BRAND_COLORS.amarelo };
  return { key: "normal", label: "> 90 dias", color: BRAND_COLORS.verde };
}

function accountabilityUrgencyBand(days) {
  if (days === null) return { key: "indefinido", label: "", color: "var(--tinta-suave)" };
  if (days > 180) return { key: "urgente", label: "", color: BRAND_COLORS.laranja };
  if (days >= 91) return { key: "alerta", label: "", color: BRAND_COLORS.amarelo };
  return { key: "normal", label: "", color: BRAND_COLORS.verde };
}

function isInExecution(status) {
  return (status || "").trim() === "Em execução";
}

function isInAccountability(status) {
  const s = status || "";
  return s.includes("Prestação de Contas") && !s.includes("Aprovada");
}

function hasConvenio(row) {
  const nr = (row.convenioNumber || "").trim();
  return nr && nr !== "—";
}

function isProposalInFormalization(row) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  // Regra de negócio: só exibe proposta com vigência prevista em curso; vigência vazia mantém visível.
  const vigencyInProgress = row.proposalVigencyEnd === null || row.proposalVigencyEnd >= today;
  return !hasConvenio(row)
    && PROPOSAL_STATUSES_IN_FORMALIZATION.includes(row.proposalStatus)
    && vigencyInProgress;
}

function lookupByConvenio(map, nr) {
  return (map && nr) ? (map[nr] || null) : null;
}

/** Número da proposta no formato "xxxxxx/AAAA"; null se o valor não casar com esse padrão. */
function normalizeProposalNumber(value) {
  const text = String(value ?? "").replace(/\s/g, "");
  const match = text.match(/^(\d{1,6})\/(\d{4})$/);
  return match ? `${match[1].padStart(6, "0")}/${match[2]}` : null;
}

function attachSigPcsFieldsByProposal(target, sigMaps) {
  const proposal = normalizeProposalNumber(target.proposalNumber);
  target.technician = lookupByConvenio(sigMaps.technicianByProposal, proposal);
  target.egCode = lookupByConvenio(sigMaps.egCodeByProposal, proposal);
  target.legalRepresentative = lookupByConvenio(sigMaps.legalRepresentativeByProposal, proposal);
  target.legalRepresentativePhone = lookupByConvenio(sigMaps.legalRepresentativePhoneByProposal, proposal);
  target.legalRepresentativeEmail = lookupByConvenio(sigMaps.legalRepresentativeEmailByProposal, proposal);
  target.focalPoint = lookupByConvenio(sigMaps.focalPointByProposal, proposal);
  target.focalPointPhone = lookupByConvenio(sigMaps.focalPointPhoneByProposal, proposal);
  target.focalPointEmail = lookupByConvenio(sigMaps.focalPointEmailByProposal, proposal);
  target.egAddress = lookupByConvenio(sigMaps.egAddressByProposal, proposal);
  target.sei = lookupByConvenio(sigMaps.seiByProposal, proposal);
  return target;
}

function attachSigPcsFields(target, nr, sigMaps = {}) {
  // Regra de negócio: a ligação pela proposta da SIG_PCS só vale para linhas sem NR_CONVENIO.
  if (!nr) return attachSigPcsFieldsByProposal(target, sigMaps);
  target.technician = lookupByConvenio(sigMaps.technicianByConvenio, nr);
  target.egCode = lookupByConvenio(sigMaps.egCodeByConvenio, nr);
  target.legalRepresentative = lookupByConvenio(sigMaps.legalRepresentativeByConvenio, nr);
  target.legalRepresentativePhone = lookupByConvenio(sigMaps.legalRepresentativePhoneByConvenio, nr);
  target.legalRepresentativeEmail = lookupByConvenio(sigMaps.legalRepresentativeEmailByConvenio, nr);
  target.focalPoint = lookupByConvenio(sigMaps.focalPointByConvenio, nr);
  target.focalPointPhone = lookupByConvenio(sigMaps.focalPointPhoneByConvenio, nr);
  target.focalPointEmail = lookupByConvenio(sigMaps.focalPointEmailByConvenio, nr);
  target.egAddress = lookupByConvenio(sigMaps.egAddressByConvenio, nr);
  return target;
}

function transformConvenioRow(rawRow, executedValueByConvenio, sigMaps = {}) {
  const cols = CONVENIO_COLUMNS;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const nr = (rawRow[cols.convenioNumber] || "").trim();

  const startDate = parseDate(rawRow[cols.vigencyStart]);
  const endDate = parseDate(rawRow[cols.vigencyEnd]);
  const executedValue = nr ? (executedValueByConvenio[nr] || 0) : 0;
  const globalValue = parseNum(rawRow[cols.convenioGlobalValue]);
  const disbursedValue = parseNum(rawRow[cols.disbursedValue]);
  const status = rawRow[cols.status] || "Não informada";
  const inExecution = isInExecution(status);

  const rawDaysRemaining = endDate
    ? (inExecution ? daysBetween(endDate, today) : daysBetween(today, endDate))
    : null;
  const daysRemaining = rawDaysRemaining === null
    ? null
    : (inExecution ? rawDaysRemaining : Math.abs(rawDaysRemaining));
  const band = inExecution
    ? executionUrgencyBand(rawDaysRemaining)
    : accountabilityUrgencyBand(daysRemaining);

  let vigencyPercent = null;
  if (startDate && endDate && endDate > startDate) {
    const totalDays = daysBetween(endDate, startDate);
    const elapsedDays = daysBetween(today, startDate);
    vigencyPercent = Math.min(100, Math.max(0, (elapsedDays / totalDays) * 100));
  }

  let executionPercent = null;
  if (globalValue > 0) {
    executionPercent = Math.min(100, Math.max(0, (executedValue / globalValue) * 100));
  }

  let disbursementPercent = null;
  if (globalValue > 0) {
    disbursementPercent = Math.min(100, Math.max(0, (disbursedValue / globalValue) * 100));
  }

  const row = {
    proposalId: rawRow[cols.proposalId] || "",
    proponent: rawRow[cols.proponent] || "(sem nome cadastrado)",
    modality: rawRow[cols.modality] || "—",
    convenioNumber: nr || "—",
    processNumber: normalizeProcessNumber(rawRow[cols.processNumber]),
    status,
    vigencyPercent,
    executionPercent,
    disbursementPercent,
    daysRemaining,
    band,
    proposalNumber: rawRow.NR_PROPOSTA || "",
    proposalStatus: rawRow.SIT_PROPOSTA || "",
    proposalYear: rawRow.ANO_PROP || "",
    proposalSortKey: `${rawRow.ANO_PROP || ""}${String(rawRow.NR_PROPOSTA || "").replace(/\/\d{4}$/, "")}`,
    proposalVigencyEnd: parseDate(rawRow.DIA_FIM_VIGENCIA_PROPOSTA),
  };

  if (sigMaps.technicianByConvenio || sigMaps.egCodeByConvenio) {
    row.vigencyEndDate = endDate;
    attachSigPcsFields(row, nr, sigMaps);
  }

  return row;
}

/* --- 5. Aggregations --- */

function buildUsedYieldMap(requests) {
  const map = Object.create(null);
  for (const row of requests) {
    const status = (row.STATUS_SOLICITACAO_REND_APLICACAO || "").trim();
    if (status !== APPROVED_YIELD_STATUS) continue;
    const nr = String(row.NR_CONVENIO || "").trim();
    if (!nr) continue;
    map[nr] = (map[nr] || 0) + parseNum(row.VALOR_APROVADO_SOLICITACAO_REND_APLICACAO);
  }
  return map;
}

function setConvenioField(map, nr, value) {
  const text = String(value || "").trim();
  if (text) map[nr] = text;
}

/**
 * Resolve campo lógico → índice a partir da linha de cabeçalho.
 * Cabeçalho ausente resolve para -1: o campo fica vazio em todas as linhas.
 */
function resolveColumnIndexes(headerRow, columns, sheetName) {
  const headers = (headerRow || []).map((header) => String(header ?? "").trim());
  const indexes = {};
  for (const [field, name] of Object.entries(columns)) {
    const index = headers.indexOf(name);
    if (index < 0) {
      console.warn(`${sheetName}: cabeçalho "${name}" não encontrado; campo ${field} ficará vazio.`);
    } else if (headers.indexOf(name, index + 1) >= 0) {
      console.warn(`${sheetName}: cabeçalho "${name}" duplicado; usada a primeira ocorrência (coluna ${index + 1}).`);
    }
    indexes[field] = index;
  }
  return indexes;
}

function buildTechnicianAssignment(rows, sigHeaders = SIG_PCS_COLUMNS) {
  const sigColumns = resolveColumnIndexes(rows[0], sigHeaders, "SIG_PCS");
  const byTechnician = {};
  const byConvenio = {};
  const egCodeByConvenio = {};
  const legalRepresentativeByConvenio = {};
  const legalRepresentativePhoneByConvenio = {};
  const legalRepresentativeEmailByConvenio = {};
  const focalPointByConvenio = {};
  const focalPointPhoneByConvenio = {};
  const focalPointEmailByConvenio = {};
  const egAddressByConvenio = {};
  const kitchenQuantityByConvenio = {};
  const proposalsByTechnician = {};
  const technicianByProposal = {};
  const egCodeByProposal = {};
  const legalRepresentativeByProposal = {};
  const legalRepresentativePhoneByProposal = {};
  const legalRepresentativeEmailByProposal = {};
  const focalPointByProposal = {};
  const focalPointPhoneByProposal = {};
  const focalPointEmailByProposal = {};
  const egAddressByProposal = {};
  const seiByProposal = {};
  const kitchenQuantityByProposal = {};
  const seenProposals = new Set();
  const seenConvenios = new Set();
  const firstTechnicianByKey = {};
  const sigPcsAudit = { dataRows: 0, ignoredInvalid: [], withoutTechnician: [], duplicates: [] };

  for (const [index, row] of rows.slice(1).entries()) {
    const sheetLine = index + 2;
    if (!row.some((cell) => String(cell ?? "").trim() !== "")) continue;
    sigPcsAudit.dataRows += 1;
    const nr = String(row[sigColumns.convenio] || "").trim();
    if (!nr) {
      const rawProposal = row[sigColumns.proposal];
      const proposal = normalizeProposalNumber(rawProposal);
      if (!proposal) {
        console.warn(`SIG_PCS linha ${sheetLine}: sem Nº TransfereGov e com proposta inválida ou vazia ("${rawProposal ?? ""}"); linha ignorada.`);
        sigPcsAudit.ignoredInvalid.push({ line: sheetLine, rawProposal: String(rawProposal ?? "") });
        continue;
      }
      const technician = String(row[sigColumns.technician] || "").trim();
      if (seenProposals.has(proposal)) {
        console.warn(`SIG_PCS linha ${sheetLine}: proposta ${proposal} repetida; prevalece a primeira linha.`);
        sigPcsAudit.duplicates.push({
          line: sheetLine, number: proposal, technician,
          firstTechnician: firstTechnicianByKey[`P:${proposal}`] || "",
        });
        continue;
      }
      seenProposals.add(proposal);
      firstTechnicianByKey[`P:${proposal}`] = technician;

      if (!technician) sigPcsAudit.withoutTechnician.push({ line: sheetLine, number: proposal });
      if (technician) {
        technicianByProposal[proposal] = technician;
        if (!proposalsByTechnician[technician]) proposalsByTechnician[technician] = [];
        proposalsByTechnician[technician].push(proposal);
      }

      setConvenioField(egCodeByProposal, proposal, row[sigColumns.egCode]);
      setConvenioField(legalRepresentativeByProposal, proposal, row[sigColumns.legalRepresentative]);
      setConvenioField(legalRepresentativePhoneByProposal, proposal, row[sigColumns.legalRepresentativePhone]);
      setConvenioField(legalRepresentativeEmailByProposal, proposal, formatEmail(row[sigColumns.legalRepresentativeEmail]));
      setConvenioField(focalPointByProposal, proposal, row[sigColumns.focalPoint]);
      setConvenioField(focalPointPhoneByProposal, proposal, row[sigColumns.focalPointPhone]);
      setConvenioField(focalPointEmailByProposal, proposal, formatEmail(row[sigColumns.focalPointEmail]));
      setConvenioField(egAddressByProposal, proposal, row[sigColumns.egAddress]);
      const sei = String(row[sigColumns.sei] || "").trim();
      if (sei) seiByProposal[proposal] = normalizeProcessNumber(sei);

      const proposalKitchens = parseLocaleNumber(row[sigColumns.kitchenQuantity]);
      if (proposalKitchens !== null) kitchenQuantityByProposal[proposal] = proposalKitchens;
      continue;
    }

    const technician = String(row[sigColumns.technician] || "").trim();
    if (seenConvenios.has(nr)) {
      console.warn(`SIG_PCS linha ${sheetLine}: convênio ${nr} repetido; prevalece a primeira linha.`);
      sigPcsAudit.duplicates.push({
        line: sheetLine, number: nr, technician,
        firstTechnician: firstTechnicianByKey[`C:${nr}`] || "",
      });
      continue;
    }
    seenConvenios.add(nr);
    firstTechnicianByKey[`C:${nr}`] = technician;
    if (!technician) sigPcsAudit.withoutTechnician.push({ line: sheetLine, number: nr });

    if (technician) {
      byConvenio[nr] = technician;
      if (!byTechnician[technician]) byTechnician[technician] = [];
      byTechnician[technician].push(nr);
    }

    setConvenioField(egCodeByConvenio, nr, row[sigColumns.egCode]);
    setConvenioField(legalRepresentativeByConvenio, nr, row[sigColumns.legalRepresentative]);
    setConvenioField(legalRepresentativePhoneByConvenio, nr, row[sigColumns.legalRepresentativePhone]);
    setConvenioField(legalRepresentativeEmailByConvenio, nr, formatEmail(row[sigColumns.legalRepresentativeEmail]));
    setConvenioField(focalPointByConvenio, nr, row[sigColumns.focalPoint]);
    setConvenioField(focalPointPhoneByConvenio, nr, row[sigColumns.focalPointPhone]);
    setConvenioField(focalPointEmailByConvenio, nr, formatEmail(row[sigColumns.focalPointEmail]));
    setConvenioField(egAddressByConvenio, nr, row[sigColumns.egAddress]);

    const kitchenQuantityRaw = String(row[sigColumns.kitchenQuantity] || "").trim();
    if (kitchenQuantityRaw) {
      const qty = Number(kitchenQuantityRaw.replace(",", "."));
      if (Number.isFinite(qty)) kitchenQuantityByConvenio[nr] = qty;
    }
  }
  return {
    byTechnician,
    byConvenio,
    egCodeByConvenio,
    legalRepresentativeByConvenio,
    legalRepresentativePhoneByConvenio,
    legalRepresentativeEmailByConvenio,
    focalPointByConvenio,
    focalPointPhoneByConvenio,
    focalPointEmailByConvenio,
    egAddressByConvenio,
    kitchenQuantityByConvenio,
    proposalsByTechnician,
    technicianByProposal,
    egCodeByProposal,
    legalRepresentativeByProposal,
    legalRepresentativePhoneByProposal,
    legalRepresentativeEmailByProposal,
    focalPointByProposal,
    focalPointPhoneByProposal,
    focalPointEmailByProposal,
    egAddressByProposal,
    seiByProposal,
    kitchenQuantityByProposal,
    sigPcsAudit,
  };
}

function normalizeKitchenCode(value) {
  return String(value || "").trim().toUpperCase();
}

function isValidState(value) {
  const uf = String(value || "").trim().toUpperCase();
  return VALID_UF.test(uf) ? uf : "";
}

function buildStateByKitchenMap(kitchens) {
  const map = Object.create(null);
  for (const row of kitchens) {
    const code = normalizeKitchenCode(row["Código da Cozinha"]);
    const state = isValidState(row.UF);
    if (!code || !state) continue;
    map[code] = state;
  }
  return map;
}

function getStatesFromKitchenSheet(kitchens) {
  return [...new Set(
    kitchens.map((r) => isValidState(r.UF)).filter(Boolean),
  )].sort((a, b) => a.localeCompare(b, "pt-BR"));
}

function getProposalIdsWithConvenio(convenios) {
  const ids = new Set();
  for (const row of convenios) {
    if (String(row.NR_CONVENIO || "").trim() === "") continue;
    const id = String(row.ID_PROPOSTA || "").trim();
    if (id) ids.add(id);
  }
  return ids;
}

function monthsBetween(startDate, endDate) {
  return (endDate.getFullYear() - startDate.getFullYear()) * 12
    + (endDate.getMonth() - startDate.getMonth());
}

function transformPartnershipInstrumentRow(
  rawRow,
  usedYieldByConvenio,
  executedValueByConvenio,
  today,
  {
    technicianByConvenio,
    egCodeByConvenio,
    legalRepresentativeByConvenio,
    legalRepresentativePhoneByConvenio,
    legalRepresentativeEmailByConvenio,
    focalPointByConvenio,
    focalPointPhoneByConvenio,
    focalPointEmailByConvenio,
    egAddressByConvenio,
    kitchenQuantityByConvenio,
  } = {},
) {
  const nrConvenio = String(rawRow.NR_CONVENIO || "").trim();
  const startDate = parseDate(rawRow.DIA_INIC_VIGENC_CONV);
  const endDate = parseDate(rawRow.DIA_FIM_VIGENC_CONV);
  const accountabilityDeadline = parseDate(rawRow.DIA_LIMITE_PREST_CONTAS);

  const globalProposalValue = parseNum(rawRow.VL_GLOBAL_PROP);
  const availableYield = parseNum(rawRow.VL_RENDIMENTO_APLICACAO);
  const usedYield = nrConvenio ? (usedYieldByConvenio[nrConvenio] || 0) : 0;
  const totalYield = usedYield + availableYield;
  const accountBalance = parseNum(rawRow.VL_SALDO_CONTA);
  const executedValue = nrConvenio ? (executedValueByConvenio[nrConvenio] || 0) : 0;
  const executedValuePercent = globalProposalValue > 0
    ? (executedValue / globalProposalValue) * 100
    : null;

  let totalVigencyDays = null;
  let totalVigencyMonths = null;
  let elapsedDays = null;
  let daysRemaining = null;
  let elapsedTimePercent = null;

  if (startDate && endDate) {
    totalVigencyDays = daysBetween(endDate, startDate);
    totalVigencyMonths = monthsBetween(startDate, endDate);
    if (totalVigencyDays >= 0) {
      const rawElapsed = daysBetween(today, startDate);
      elapsedDays = Math.min(totalVigencyDays, Math.max(0, rawElapsed));
      daysRemaining = totalVigencyDays - elapsedDays;
      elapsedTimePercent = totalVigencyDays > 0
        ? (elapsedDays / totalVigencyDays) * 100
        : null;
    }
  }

  return attachSigPcsFields({
    proposalId: rawRow.ID_PROPOSTA || "",
    modality: rawRow.MODALIDADE || "—",
    kitchenQuantity: (kitchenQuantityByConvenio && nrConvenio
      && kitchenQuantityByConvenio[nrConvenio] !== undefined)
      ? kitchenQuantityByConvenio[nrConvenio]
      : null,
    proposalNumber: rawRow.NR_PROPOSTA || "—",
    convenioNumber: nrConvenio || "—",
    proponent: rawRow.NM_PROPONENTE || "(sem nome cadastrado)",
    cnpj: rawRow.IDENTIF_PROPONENTE || "—",
    processNumber: normalizeProcessNumber(rawRow.NR_PROCESSO),
    state: rawRow.UF_PROPONENTE || "—",
    programCode: rawRow.COD_PROGRAMA || "—",
    globalProposalValue,
    repasseValue: parseNum(rawRow.VL_REPASSE_PROP),
    counterpartValue: parseNum(rawRow.VL_CONTRAPARTIDA_PROP),
    availableYield,
    usedYield,
    totalYield,
    accountBalance,
    disbursedValue: parseNum(rawRow.VL_DESEMBOLSADO_CONV),
    executedValue,
    executedValuePercent,
    vigencyStart: startDate,
    vigencyEnd: endDate,
    accountabilityDeadline,
    totalVigencyMonths,
    totalVigencyDays,
    elapsedDays,
    daysRemaining,
    elapsedTimePercent,
    currentDate: today,
    status: rawRow.SIT_CONVENIO || "—",
    band: executionUrgencyBand(daysRemaining),
  }, nrConvenio, {
    technicianByConvenio,
    egCodeByConvenio,
    legalRepresentativeByConvenio,
    legalRepresentativePhoneByConvenio,
    legalRepresentativeEmailByConvenio,
    focalPointByConvenio,
    focalPointPhoneByConvenio,
    focalPointEmailByConvenio,
    egAddressByConvenio,
  });
}

function transformApplicationPlanRow(rawRow, stateByKitchen) {
  const kitchenCode = normalizeKitchenCode(rawRow.CS_CODIGO);
  const proposalId = String(rawRow.ID_PROPOSTA || "").trim();
  const proposalLink = proposalId
    ? (String(rawRow.LINK_PROPOSTA || "").trim() || `${PROPOSTA_DETAIL_URL}${proposalId}`)
    : "";
  return {
    type: getInstrumentCategory(rawRow),
    state: (kitchenCode && stateByKitchen[kitchenCode]) || "—",
    kitchenCode: kitchenCode || "—",
    proposalId,
    proposalLink,
    proposalNumber: rawRow.NR_PROPOSTA || "—",
    acronym: rawRow.SIGLA || "—",
    municipality: rawRow.MUNICIPIO || "—",
    acquisitionNature: rawRow.NATUREZA_AQUISICAO || "—",
    itemDescription: rawRow.DESCRICAO_ITEM || "—",
    itemZip: rawRow.CEP_ITEM || "—",
    itemAddress: rawRow.ENDERECO_ITEM || "—",
    expenseType: rawRow.TIPO_DESPESA_ITEM || "—",
    expenseNature: rawRow.NATUREZA_DESPESA || "—",
    itemStatus: rawRow.SIT_ITEM || "—",
    expenseNatureCode: rawRow.COD_NATUREZA_DESPESA || "—",
    itemQuantity: parseNum(rawRow.QTD_ITEM),
    unitValue: parseNum(rawRow.VALOR_UNITARIO_ITEM),
    totalValue: parseNum(rawRow.VALOR_TOTAL_ITEM),
    itemPadId: String(rawRow.ID_ITEM_PAD || "").trim() || "—",
    itemPadLink: String(rawRow.ID_ITEM_PAD || "").trim()
      ? `${ITEM_PAD_DETAIL_URL}${String(rawRow.ID_ITEM_PAD).trim()}`
      : "",
  };
}

function loadPartnershipInstruments() {
  return Promise.all([
    parseCsv(CSV_URL),
    parseCsv(CSV_URL_SOLICITACAO_RENDIMENTO),
    loadValorExecutadoMap(),
    parseCsv(CSV_URL_SIG_PCS, { header: false }),
  ]).then(([convenios, requests, executedValueByConvenio, assignments]) => {
    const loadDate = new Date();
    loadDate.setHours(0, 0, 0, 0);
    const usedYieldByConvenio = buildUsedYieldMap(requests);
    const {
      byConvenio: technicianByConvenio,
      egCodeByConvenio,
      legalRepresentativeByConvenio,
      legalRepresentativePhoneByConvenio,
      legalRepresentativeEmailByConvenio,
      focalPointByConvenio,
      focalPointPhoneByConvenio,
      focalPointEmailByConvenio,
      egAddressByConvenio,
      kitchenQuantityByConvenio,
    } = buildTechnicianAssignment(assignments);
    const rows = convenios
      .filter((r) => String(r.NR_CONVENIO || "").trim() !== "")
      .map((r) => transformPartnershipInstrumentRow(
        r, usedYieldByConvenio, executedValueByConvenio, loadDate,
        {
          technicianByConvenio,
          egCodeByConvenio,
          legalRepresentativeByConvenio,
          legalRepresentativePhoneByConvenio,
          legalRepresentativeEmailByConvenio,
          focalPointByConvenio,
          focalPointPhoneByConvenio,
          focalPointEmailByConvenio,
          egAddressByConvenio,
          kitchenQuantityByConvenio,
        },
      ));
    return { rows, loadDate, executedValueByConvenio };
  });
}

function loadAgreedValueData() {
  return Promise.all([
    parseCsv(CSV_URL_VIEW_PLANO_APLICACAO),
    parseCsv(CSV_URL_COZINHA),
    parseCsv(CSV_URL),
  ]).then(([planRows, kitchens, convenios]) => {
    const proposalIds = getProposalIdsWithConvenio(convenios);
    const stateByKitchen = buildStateByKitchenMap(kitchens);
    const kitchenStates = getStatesFromKitchenSheet(kitchens);
    const rows = planRows
      .filter((r) => proposalIds.has(String(r.ID_PROPOSTA || "").trim()))
      .map((r) => transformApplicationPlanRow(r, stateByKitchen));
    return { rows, kitchenStates, planRows, kitchens, convenios };
  });
}

/* --- 6. Query helpers (operacional) --- */

function tableExists(data, name) {
  return Array.isArray(data[name]) && data[name].length > 0;
}

function tableColumns(data, name) {
  const rows = data[name];
  if (!rows?.length) return [];
  return Object.keys(rows[0]);
}

function hasColumn(data, table, col) {
  return tableColumns(data, table).includes(col);
}

function findBy(data, table, col, val) {
  return data[table]?.find((row) => row[col] === val) || null;
}

function filterBy(data, table, col, val) {
  return (data[table] || []).filter((row) => row[col] === val);
}

function filterIn(data, table, col, values) {
  if (!values.length) return [];
  const allowed = new Set(values);
  return (data[table] || []).filter((row) => allowed.has(row[col]));
}

function uniqueBiddings(rows) {
  const byId = new Map();
  for (const row of rows) {
    if (row.ID_LICITACAO && !byId.has(row.ID_LICITACAO)) {
      byId.set(row.ID_LICITACAO, row);
    }
  }
  return [...byId.values()];
}

function buildConvenioListFromData(data) {
  return data.convenio
    .filter((c) => String(c.NR_CONVENIO ?? "").trim())
    .map((c) => ({
      NR_CONVENIO: c.NR_CONVENIO,
      ID_PROPOSTA: c.ID_PROPOSTA,
      SIT_CONVENIO: c.SIT_CONVENIO,
      VL_REPASSE_CONV: c.VL_REPASSE_CONV,
      NM_PROPONENTE: c.NM_PROPONENTE,
      UF_PROPONENTE: c.UF_PROPONENTE,
      MUNIC_PROPONENTE: c.MUNIC_PROPONENTE,
      OBJETO_PROPOSTA: c.OBJETO_PROPOSTA,
      NOME_PROGRAMA: c.NOME_PROGRAMA ?? "",
    }))
    .sort((a, b) => (+a.NR_CONVENIO) - (+b.NR_CONVENIO));
}

/* --- 7. view_pagamento · execução agregada --- */

function pickFirstNonEmpty(current, incoming) {
  const value = String(incoming ?? "").trim();
  if (!value) return current;
  if (current && current !== "—") return current;
  return value;
}

function aggregateExecutionFromPagamentoView(pagamentoRows) {
  const byConvenio = Object.create(null);

  for (const raw of pagamentoRows) {
    const nr = String(raw.NR_CONVENIO || "").trim();
    if (!nr) continue;

    if (!byConvenio[nr]) {
      byConvenio[nr] = {
        proposalId: "",
        modality: "—",
        proposalYear: "",
        proposalNumber: "—",
        convenioNumber: nr,
        proponent: "—",
        processNumber: "—",
        state: "—",
        paidValue: 0,
        globalProposalValue: 0,
      };
    }

    const row = byConvenio[nr];
    row.paidValue += parseNum(raw.VL_PAGO);
    row.proposalId = pickFirstNonEmpty(row.proposalId, raw.ID_PROPOSTA);
    row.modality = pickFirstNonEmpty(row.modality, raw.MODALIDADE) || "—";
    row.proposalYear = pickFirstNonEmpty(row.proposalYear, raw.ANO_PROP) || "";
    row.proposalNumber = pickFirstNonEmpty(row.proposalNumber, raw.NR_PROPOSTA) || "—";
    row.proponent = pickFirstNonEmpty(row.proponent, raw.NM_PROPONENTE) || "—";
    row.processNumber = normalizeProcessNumber(
      pickFirstNonEmpty(row.processNumber, raw.NR_PROCESSO),
    );
    row.state = pickFirstNonEmpty(row.state, raw.UF_PROPONENTE) || "—";

    const globalValue = parseNum(raw.VL_GLOBAL_PROP);
    if (globalValue > 0) row.globalProposalValue = globalValue;
  }

  return Object.values(byConvenio).map((row) => {
    const executionPercent = row.globalProposalValue > 0
      ? Math.min(100, Math.max(0, (row.paidValue / row.globalProposalValue) * 100))
      : null;
    const type = getInstrumentCategory({
      MODALIDADE: row.modality === "—" ? "" : row.modality,
      ANO_PROP: row.proposalYear,
    });
    return {
      ...row,
      type,
      proponent: row.proponent === "—" ? "(sem nome cadastrado)" : row.proponent,
      executionPercent,
    };
  });
}

function loadExecutionFromPagamentoView() {
  return parseCsv(CSV_URL_VIEW_PAGAMENTO).then((pagamentoRows) => ({
    rows: aggregateExecutionFromPagamentoView(pagamentoRows || []),
  }));
}

/* --- 8. Status UI --- */

function setStatusBanner(selector, message, kind) {
  const el = document.querySelector(selector);
  el.textContent = message;
  el.className = "status-banner" + (kind ? ` ${kind}` : "");
}

function setStatusDot(selector, message, hasError) {
  const el = document.querySelector(selector);
  el.innerHTML = `<span class="ponto${hasError ? " erro" : ""}"></span><span>${message}</span>`;
}

/* --- 9. Carga da equipe --- */

/** Aceita 0.5, 0,5, 1.234,5 e 1,234.5. Retorna null quando não for número. */
function parseLocaleNumber(value) {
  let text = String(value ?? "").replace(/\s/g, "");
  if (!text || !/^[+-]?[\d.,]+$/.test(text)) return null;
  const lastDot = text.lastIndexOf(".");
  const lastComma = text.lastIndexOf(",");
  if (lastDot >= 0 && lastComma >= 0) {
    const decimal = lastDot > lastComma ? "." : ",";
    const thousands = decimal === "." ? "," : ".";
    text = text.split(thousands).join("").replace(decimal, ".");
  } else if (lastComma >= 0) {
    text = text.replace(",", ".");
  }
  const n = Number(text);
  return Number.isFinite(n) ? n : null;
}

function normalizePersonName(value) {
  return String(value ?? "")
    .trim()
    .toUpperCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ");
}

/** Lê o campo de uma linha de CSV comparando o cabeçalho normalizado (sem acento/caixa). */
function getFieldByNormalizedHeader(row, header) {
  const wanted = normalizePersonName(header);
  for (const key of Object.keys(row)) {
    if (normalizePersonName(key) === wanted) return row[key];
  }
  return undefined;
}

/** Data dd/mm/aaaa (ou ISO) → Date à meia-noite; null se vazia/inválida. */
function parseTeamDate(value) {
  const parts = parseDateParts(value);
  if (parts) return new Date(parts.y, parts.mo - 1, parts.d);
  return parseDate(value);
}

async function loadTeam() {
  const rows = await parseCsv(CSV_URL_TECNICAS);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const team = new Map();
  for (const row of rows) {
    const name = String(getFieldByNormalizedHeader(row, "Nome") ?? "").trim();
    if (!name) continue;

    let capacity = parseLocaleNumber(getFieldByNormalizedHeader(row, "Capacidade"));
    let capacityFallback = false;
    if (capacity === null || capacity <= 0) {
      capacityFallback = true;
      console.warn(`Tecnicas: capacidade inválida ou vazia para "${name}"; usando 1.`);
      capacity = 1;
    }
    const role = normalizePersonName(getFieldByNormalizedHeader(row, "Papel")) === "COORDENACAO"
      ? "coordenacao" : "tecnica";
    const start = parseTeamDate(getFieldByNormalizedHeader(row, "Início"));
    const end = parseTeamDate(getFieldByNormalizedHeader(row, "Fim"));
    const active = !((start && start > today) || (end && end < today));
    team.set(normalizePersonName(name), { name, capacity, capacityFallback, role, start, end, active });
  }
  return team;
}

async function loadLoadParameters() {
  const rows = await parseCsv(CSV_URL_PARAMETROS_CARGA);
  const phaseByName = {
    FORMALIZACAO: "formalizacao",
    EXECUCAO: "execucao",
    "PRESTACAO DE CONTAS": "prestacao",
  };
  const params = {};
  for (const row of rows) {
    const key = phaseByName[normalizePersonName(getFieldByNormalizedHeader(row, "Fase"))];
    if (!key) continue;
    const perInstrument = parseLocaleNumber(getFieldByNormalizedHeader(row, "Peso por instrumento"));
    const perKitchen = parseLocaleNumber(getFieldByNormalizedHeader(row, "Peso por cozinha"));
    if (perInstrument === null || perKitchen === null) {
      throw new Error(`Parametros_Carga: peso inválido ou vazio para a fase "${getFieldByNormalizedHeader(row, "Fase")}".`);
    }
    params[key] = { perInstrument, perKitchen };
  }
  const labels = { formalizacao: "Formalização", execucao: "Execução", prestacao: "Prestação de contas" };
  for (const key of Object.keys(labels)) {
    if (!params[key]) throw new Error(`Parametros_Carga: fase "${labels[key]}" não encontrada.`);
  }
  return params;
}

function instrumentPhase(row) {
  if (isProposalInFormalization(row)) return "formalizacao";
  if (hasConvenio(row) && isInExecution(row.status)) return "execucao";
  if (hasConvenio(row) && isInAccountability(row.status)) return "prestacao";
  return "encerrado";
}

const ACTIVE_LOAD_PHASES = ["formalizacao", "execucao", "prestacao"];

function computeTeamLoad({ rows, assignment, team, params }) {
  const rowByConvenio = new Map();
  const rowByProposal = new Map();
  for (const row of rows) {
    if (hasConvenio(row)) rowByConvenio.set(row.convenioNumber, row);
    const proposal = normalizeProposalNumber(row.proposalNumber);
    if (proposal && (!rowByProposal.has(proposal) || !hasConvenio(row))) rowByProposal.set(proposal, row);
  }

  const people = new Map();
  const ensurePerson = (name) => {
    const key = normalizePersonName(name);
    if (!people.has(key)) {
      const member = team.get(key);
      people.set(key, {
        key,
        name: member ? member.name : name,
        role: member ? member.role : "tecnica",
        capacity: member ? member.capacity : 1,
        capacityFallback: member ? !!member.capacityFallback : false,
        active: member ? member.active : true,
        inTeamSheet: !!member,
        counts: { formalizacao: 0, execucao: 0, prestacao: 0, encerrado: 0, nao_localizado: 0 },
        kitchens: { formalizacao: 0, execucao: 0, prestacao: 0 },
        load: { formalizacao: 0, execucao: 0, prestacao: 0, total: 0 },
        instruments: [],
        balanced: false,
        expectedLoad: null,
        index: null,
        status: null,
      });
    }
    return people.get(key);
  };
  for (const member of team.values()) ensurePerson(member.name);

  const byPhase = { formalizacao: 0, execucao: 0, prestacao: 0, encerrado: 0, nao_localizado: 0 };
  const notFound = [];
  let assignedInSigPcs = 0;

  const addInstrument = (technician, kind, number, row, rawKitchens) => {
    const person = ensurePerson(technician);
    assignedInSigPcs += 1;
    const phase = row ? instrumentPhase(row) : "nao_localizado";
    const kitchens = Number.isFinite(rawKitchens) ? rawKitchens : 0;
    let load = 0;
    if (ACTIVE_LOAD_PHASES.includes(phase)) {
      load = params[phase].perInstrument + params[phase].perKitchen * kitchens;
      person.kitchens[phase] += kitchens;
      person.load[phase] += load;
      person.load.total += load;
    }
    person.counts[phase] += 1;
    byPhase[phase] += 1;
    const instrument = {
      proponent: row ? row.proponent : "(não localizado)",
      egCode: (row && row.egCode) || "",
      number,
      kind,
      phase,
      kitchens,
      load,
    };
    person.instruments.push(instrument);
    if (!row) notFound.push({ ...instrument, technician: person.name });
  };

  for (const [technician, list] of Object.entries(assignment.byTechnician || {})) {
    for (const nr of list) {
      const row = rowByConvenio.get(nr) || null;
      const qty = assignment.kitchenQuantityByConvenio ? assignment.kitchenQuantityByConvenio[nr] : undefined;
      addInstrument(technician, "convenio", nr, row, qty);
    }
  }
  for (const [technician, list] of Object.entries(assignment.proposalsByTechnician || {})) {
    for (const proposal of list) {
      const row = rowByProposal.get(proposal) || null;
      const qty = assignment.kitchenQuantityByProposal ? assignment.kitchenQuantityByProposal[proposal] : undefined;
      addInstrument(technician, "proposta", proposal, row, qty);
    }
  }

  // Instrumentos em fase ativa sem técnica na SIG_PCS.
  const withoutTechnicianList = [];
  for (const row of rows) {
    const phase = instrumentPhase(row);
    if (!ACTIVE_LOAD_PHASES.includes(phase)) continue;
    if (row.technician) continue;
    withoutTechnicianList.push({
      proponent: row.proponent,
      egCode: row.egCode || "",
      number: hasConvenio(row) ? row.convenioNumber : (normalizeProposalNumber(row.proposalNumber) || row.proposalNumber || "—"),
      phase,
    });
  }

  // Balanceamento.
  const all = [...people.values()];
  let totalLoad = 0;
  let totalCapacity = 0;
  for (const p of all) {
    p.balanced = p.role === "tecnica" && p.active === true;
    if (p.balanced) {
      totalLoad += p.load.total;
      totalCapacity += p.capacity;
    }
  }
  const target = totalCapacity > 0 ? totalLoad / totalCapacity : 0;
  for (const p of all) {
    if (!p.balanced) continue;
    p.expectedLoad = target * p.capacity;
    if (p.expectedLoad > 0) {
      p.index = p.load.total / p.expectedLoad;
      p.status = p.index < 1 - LOAD_TOLERANCE ? "abaixo"
        : p.index > 1 + LOAD_TOLERANCE ? "acima" : "na_faixa";
    }
  }

  // Proponentes divididos entre pessoas (apenas instrumentos em fase ativa).
  const groups = new Map();
  for (const p of all) {
    for (const ins of p.instruments) {
      if (!ACTIVE_LOAD_PHASES.includes(ins.phase)) continue;
      const key = ins.egCode ? `EG:${ins.egCode}` : `NM:${normalizePersonName(ins.proponent)}`;
      if (!groups.has(key)) groups.set(key, { proponent: ins.proponent, egCode: ins.egCode, people: new Map() });
      const g = groups.get(key);
      g.people.set(p.name, (g.people.get(p.name) || 0) + 1);
    }
  }
  const splitProponents = [...groups.values()]
    .filter((g) => g.people.size > 1)
    .map((g) => ({
      proponent: g.proponent,
      egCode: g.egCode,
      people: [...g.people.entries()].map(([name, count]) => ({ name, count })),
    }));

  const audit = assignment.sigPcsAudit || { dataRows: 0, ignoredInvalid: [], withoutTechnician: [], duplicates: [] };
  const phaseSum = Object.values(byPhase).reduce((a, b) => a + b, 0);
  const assignedUnique = assignedInSigPcs;
  const phaseSumOk = assignedUnique === phaseSum;
  const rowsSum = assignedUnique + audit.duplicates.length + audit.withoutTechnician.length + audit.ignoredInvalid.length;
  const rowsSumOk = audit.dataRows === rowsSum;
  if (!phaseSumOk) {
    console.error(`Carga: instrumentos únicos (${assignedUnique}) ≠ soma por fase (${phaseSum}).`);
  }
  if (!rowsSumOk) {
    console.error(`Carga: linhas de dados da SIG_PCS (${audit.dataRows}) ≠ únicos + duplicadas + sem técnica + ignoradas (${rowsSum}).`);
  }
  const invariantOk = phaseSumOk && rowsSumOk;

  return {
    people: all,
    target,
    totals: {
      assignedInSigPcs,
      byPhase,
      withoutTechnician: withoutTechnicianList.length,
      kitchensActive: all.reduce(
        (sum, p) => sum + p.kitchens.formalizacao + p.kitchens.execucao + p.kitchens.prestacao, 0),
    },
    invariantOk,
    phaseSumOk,
    rowsSumOk,
    rowsSum,
    sigPcsAudit: audit,
    capacityFallback: all.filter((p) => p.capacityFallback),
    notFound,
    withoutTechnicianList,
    missingFromTeam: all.filter((p) => !p.inTeamSheet),
    inactiveWithInstruments: all.filter((p) => !p.active && p.instruments.length > 0),
    splitProponents,
  };
}
