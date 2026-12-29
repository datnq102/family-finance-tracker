// ===== CONSTANTS =====
const STORAGE_KEY = 'pft_data_v4';
const DRAFT_STORAGE_KEY = 'pft_month_drafts_v4';
const DRAFT_SESSION_LEGACY_KEY = 'pft_month_drafts_v4';
const DU_PHONG_TARGET = 180;
const EMERGENCY_FUND_TARGET_MONTHS = 6;
const DATA_VERSION = 8;
const MONTHS_VI = ['Tháng 1','Tháng 2','Tháng 3','Tháng 4','Tháng 5','Tháng 6','Tháng 7','Tháng 8','Tháng 9','Tháng 10','Tháng 11','Tháng 12'];
const MONTHS_SHORT = ['T1','T2','T3','T4','T5','T6','T7','T8','T9','T10','T11','T12'];

const OVERVIEW_FIELDS = ['thu_nhap','chi_rieng','bieu_bo_me','dt_crypto','dt_chung_khoan','dt_vang','dt_bac','chi_gia_dinh','tiet_kiem','chi_tieu_khac','chenh_lech'];
const OVERVIEW_LABELS = ['Thu nhập','Chi tiêu','Biếu bố mẹ','ĐT Crypto','ĐT Chứng khoán','ĐT Vàng','ĐT Bạc','Chi gia đình','TK gửi kỳ hạn','Phát sinh','Chênh lệch'];
const INPUT_FIELDS = ['thu_nhap','chi_rieng','bieu_bo_me','dt_crypto','dt_chung_khoan','dt_vang','dt_bac','chi_gia_dinh','tiet_kiem','chi_tieu_khac'];
const EXPENSE_FIELDS = ['chi_rieng','bieu_bo_me','dt_crypto','dt_chung_khoan','dt_vang','dt_bac','chi_gia_dinh','tiet_kiem','chi_tieu_khac'];

const BDS_SOURCE_FIELDS = ['bds_tu_tien_mat_chong','bds_tu_tien_mat_vo','bds_tu_du_phong','bds_tu_tien_gui','bds_tu_crypto','bds_tu_chung_khoan','bds_tu_vang'];

const ASSET_FIELDS = ['ts_tien_mat','ts_du_phong','ts_tk_khac','ts_crypto','ts_chung_khoan','ts_vang','ts_bac','ts_bds'];
const ASSET_LABELS = ['TK Thanh toán','Dự phòng (gửi KH)','Tiền TK Khác','Crypto','Chứng khoán','Vàng','Bạc','BĐS'];
const ASSET_CHART_ORDER = [7, 5, 6, 3, 4, 1, 2, 0];
const ASSET_MIX_GROUPS = [
  { label: 'Bất động sản', fields: ['ts_bds'], color: '#1a365d' },
  { label: 'Vàng & bạc', fields: ['ts_vang','ts_bac'], color: '#eab308' },
  { label: 'Crypto', fields: ['ts_crypto'], color: '#7c3aed' },
  { label: 'Chứng khoán', fields: ['ts_chung_khoan'], color: '#2563eb' },
  { label: 'Tiền mặt & tiền gửi', fields: ['ts_tien_mat','ts_du_phong','ts_tk_khac'], color: '#16a34a' },
];

const CAPITAL_FIELDS = ['vdt_tien_gui','vdt_crypto','vdt_chung_khoan','vdt_vang','vdt_bac','vdt_bds'];
const CAPITAL_LABELS = ['Tiền gửi KH','Crypto','Chứng khoán','Vàng','Bạc','BĐS'];

const INVEST_ASSET_FIELDS = ['ts_du_phong','ts_crypto','ts_chung_khoan','ts_vang_dt','ts_bac','ts_bds'];
const INVEST_LABELS = ['Tiền gửi KH','Crypto','Chứng khoán','Vàng (ĐT)','Bạc','BĐS'];

const CAPITAL_TABLE_FIELDS = ['vdt_crypto','vdt_chung_khoan','vdt_vang','vdt_bac','vdt_bds'];
const CAPITAL_TABLE_LABELS = ['Crypto','Chứng khoán','Vàng','Bạc','BĐS'];
const CAPITAL_DISPLAY_FIELDS = ['vdt_crypto','vdt_chung_khoan','vdt_vang','vdt_bac','vdt_bds'];
const CAPITAL_DISPLAY_LABELS = ['Crypto','Chứng khoán','Vàng','Bạc','BĐS'];
const INVEST_DISPLAY_FIELDS = ['ts_crypto','ts_chung_khoan','ts_vang_dt','ts_bac','ts_bds'];
const INVEST_DISPLAY_LABELS = ['Crypto','Chứng khoán','Vàng (ĐT)','Bạc','BĐS'];

const CHART_COLORS = ['#16a34a','#c026d3','#475569','#7c3aed','#2563eb','#eab308','#94a3b8','#1a365d'];
const CHART_COLORS_LIGHT = ['rgba(22,163,74,0.15)','rgba(192,38,211,0.15)','rgba(71,85,105,0.15)','rgba(124,58,237,0.15)','rgba(37,99,235,0.15)','rgba(234,179,8,0.15)','rgba(148,163,184,0.15)','rgba(26,54,93,0.15)'];

const ALL_FORM_FIELDS = [...OVERVIEW_FIELDS, ...ASSET_FIELDS.filter(f => f !== 'ts_tk_khac'), ...CAPITAL_FIELDS];
const START_YEAR = 2026;
const START_MONTH = 3;
const FISCAL_MONTHS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2];
const TAB_SESSION_KEYS = { input: 'pft_input', snap: 'pft_snap' };

const VDT_ADD_MAP = {
  vdt_tien_gui: ['tiet_kiem', 'vo_tiet_kiem'],
  vdt_crypto: ['dt_crypto'],
  vdt_chung_khoan: ['dt_chung_khoan'],
  vdt_vang: ['dt_vang'],
  vdt_bac: ['dt_bac'],
  vdt_bds: ['bds_tong'],
};
const VDT_SUB_MAP = {
  vdt_tien_gui: ['bds_tu_du_phong', 'bds_tu_tien_gui'],
  vdt_crypto: [],
  vdt_chung_khoan: [],
  vdt_vang: [],
  vdt_bac: [],
  vdt_bds: [],
};

const OPENING_FIELDS = [
  'sub_tienmat_vo','sub_tienmat_chong','ts_tien_mat',
  'ts_du_phong','ts_tien_gui','ts_phuong','ts_phuong_1','ts_phuong_2',
  'sub_crypto_ledger_btc','sub_crypto_ledger_eth',
  'sub_crypto_binance_btc','sub_crypto_binance_eth',
  'sub_crypto_binance_usdt','sub_crypto_binance_others',
  'sub_crypto_total_btc','sub_crypto_total_eth','ts_crypto',
  'sub_ck_vn100','sub_ck_ccq','sub_ck_tienmat','sub_ck_others','ts_chung_khoan',
  'sub_vang_cuoi','sub_vang_btmc','sub_vang_paxg','sub_vang_tienmat','ts_vang_dt','ts_vang',
  'sub_bac_phu_quy','sub_bac_trang_suc','sub_bac_tienmat','ts_bac',
  'sub_bds_chungcu','sub_bds_datnen','ts_bds',
  'vdt_tien_gui','vdt_crypto','vdt_chung_khoan','vdt_vang','vdt_bac','vdt_bds',
];

const BDS_PROJECT = {
  title: 'BĐS — LA PURA · A4.07.07',
  duAn: 'LA PURA — A4 (Risa 2)',
  canHo: 'A4.07.07 2N1WC',
  dienTich: '56,2 m² / 62,79 m²',
  donGia: '60,4 tr/m²',
  tongGiaTri: 3396.2,
  chietKhau: 30.7,
  chietKhauPct: 1,
  tongTuCo: 894.7,
  tongNH: 2501.5,
  banGiao: 'Quý 2/2027',
  baoHanh: '60 tháng (5 năm)',
  phiQL: '16.000đ/m²/tháng (~0,9 tr/tháng)',
  nhBaoLanh: 'MB Bank (TMCP Quân Đội)',
  phatCham: '0,05%/ngày',
};
const BDS_SCHEDULE = [
  { label: 'Đợt 1 — Ký HĐ', sub: 'Vốn tự có', date: '2026-03-11', pct: 10, amount: 333.5, nguon: 'tc' },
  { label: 'Đợt 2 — 15 ngày sau', sub: 'NH giải ngân', date: '2026-03-26', pct: 40, amount: 1334.1, nguon: 'nh' },
  { label: 'Đợt 3 — Tự có', sub: '240 ngày từ Đ1', date: '2026-11-06', pct: 5, amount: 166.8, nguon: 'tc' },
  { label: 'Đợt 3 — NH giải ngân', sub: '240 ngày từ Đ1', date: '2026-11-06', pct: 15, amount: 500.3, nguon: 'nh' },
  { label: 'Đợt 4 — Tự có', sub: 'Bàn giao (incl VAT ĐS)', date: '2027-09-02', pct: 5, amount: 181.4, nguon: 'tc' },
  { label: 'Đợt 4 — NH giải ngân', sub: 'Bàn giao ~Q2/2027', date: '2027-09-02', pct: 20, amount: 667.1, nguon: 'nh' },
  { label: 'Đợt 5 — Cấp GCN', sub: 'Sau cấp sổ hồng', date: null, pct: 5, amount: 152.2, nguon: 'tc' },
  { label: 'Phí bảo trì 2%', sub: 'Nộp trước bàn giao', date: '2027-09-02', pct: null, amount: 60.9, nguon: 'tc' },
];

function getAssetVal(data, field) {
  if (!data) return 0;
  if (field === 'ts_tk_khac') return (data.ts_tien_gui || 0) + (data.ts_phuong || 0);
  return data[field] || 0;
}

function getHouseholdMonthlyIncome(data) {
  if (!data) return 0;
  return (data.thu_nhap || 0) + (data.vo_luong || 0);
}

function getHouseholdMonthlyExpenses(data) {
  if (!data) return 0;
  return ['chi_rieng','bieu_bo_me','chi_tieu_khac'].reduce((sum, field) => sum + (data[field] || 0), 0)
    + (data.vo_chi_tieu || 0) + (data.vo_tien_nha || 0);
}

// ===== STATE =====
let formMode = 'new';
let chartStacked = null, chartDonut = null, chartPerf = null, chartCryptoDonut = null, chartStockDonut = null, chartThuChiFamily = null, chartEmergencyFund = null, chartAssetMix = null;

const pctLabelPlugin = {
  id: 'pctLabels',
  afterDraw(chart) {
    const { ctx: c } = chart;
    const ds = chart.data.datasets[0];
    const t = ds.data.reduce((a, b) => a + b, 0);
    if (t === 0) return;
    chart.getDatasetMeta(0).data.forEach((arc, i) => {
      const pct = (ds.data[i] / t) * 100;
      if (pct < 3) return;
      const { x, y } = arc.tooltipPosition();
      c.save();
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = 'bold 11px Inter';
      c.fillStyle = '#fff';
      c.fillText(pct.toFixed(0) + '%', x, y);
      c.restore();
    });
  }
};

// ===== DATA LAYER =====
function getData() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch { return {}; }
}
function setDataLocal(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
function makeKey(month, year) {
  return `${year}-${String(month).padStart(2, '0')}`;
}

async function persistData(data) {
  data._version = DATA_VERSION;
  setDataLocal(data);
  if (window.__WP_FINANCE && typeof window.__WP_FINANCE.save === 'function') {
    await window.__WP_FINANCE.save(data);
  }
}

// ===== DATA MIGRATION (v3 → v4) =====
/** Apply v4 format to a parsed object (in-place). Used for localStorage v3 and for WP-seeded v3 data. */
function ensureV4Format(obj) {
  if (!obj || typeof obj !== 'object') return;
  if (obj._version >= 4) return;
  obj._version = 4;
  if (obj.initial && obj.initial.ts_tien_gui == null) obj.initial.ts_tien_gui = 0;
  if (obj.initial && obj.initial.ts_phuong == null) obj.initial.ts_phuong = 0;
  Object.keys(obj).forEach(key => {
    if (!/^\d{4}-\d{2}$/.test(key)) return;
    const entry = obj[key];
    if (entry && entry.ts_tien_gui == null) entry.ts_tien_gui = 0;
    if (entry && entry.ts_phuong == null) entry.ts_phuong = 0;
  });
  let cm = START_MONTH, cy = START_YEAR;
  while (true) {
    const k = makeKey(cm, cy);
    if (!obj[k]) break;
    const opening = getOpeningBalance(obj, cm, cy);
    if (opening) recomputeAutoFields(obj[k], opening);
    cm++; if (cm > 12) { cm = 1; cy++; }
    if (cy > START_YEAR + 15) break;
  }
}

function migrateFromV3() {
  const oldKey = 'pft_data_v3';
  const oldRaw = localStorage.getItem(oldKey);
  if (oldRaw) {
    try {
      const old = JSON.parse(oldRaw);
      if (old && typeof old === 'object') {
        const existing = localStorage.getItem(STORAGE_KEY);
        if (existing) {
          try { if (JSON.parse(existing)._version >= 4) return; } catch {}
        }
        ensureV4Format(old);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(old));
        return;
      }
    } catch (e) { console.warn('Migration v3→v4 failed:', e); }
  }
  // Data may come from WordPress (theme seeds sessionStorage with pft_data_v4). If it's v3 format, upgrade in place.
  const data = getData();
  if (data && typeof data === 'object' && Object.keys(data).length > 0 && (!data._version || data._version < 4)) {
    ensureV4Format(data);
    setDataLocal(data);
  }
}

function getDefaultVoHousingExpense(month, year) {
  if (year === 2026) return [4, 7, 10].includes(month) ? 16.7 : 1.7;
  if (year >= 2027) return '';
  return 7;
}

function splitLegacyVoHousingExpense(entry, month, year) {
  if (!entry || typeof entry !== 'object' || entry.vo_tien_nha != null) return false;
  const oldTotal = Number(entry.vo_chi_tieu) || 0;
  const defaultHousing = Number(getDefaultVoHousingExpense(month, year)) || 0;
  const housing = Math.min(defaultHousing, Math.max(oldTotal, 0));
  entry.vo_tien_nha = housing;
  entry.vo_chi_tieu = Number((oldTotal - housing).toFixed(10));
  return true;
}

function migrateVoHousingExpenseFields(data) {
  const version = Number(data._version) || 0;
  const needsLegacyReallocation = version < 6;
  const needsVersionBump = version < DATA_VERSION;
  let changed = false;
  Object.keys(data).forEach(key => {
    if (!/^\d{4}-\d{2}$/.test(key)) return;
    const entry = data[key];
    if (!entry || typeof entry !== 'object') return;
    if (!needsLegacyReallocation && entry.vo_tien_nha != null) return;

    const oldTotal = (Number(entry.vo_chi_tieu) || 0) + (Number(entry.vo_tien_nha) || 0);
    const [year, month] = key.split('-').map(Number);
    const defaultHousing = Number(getDefaultVoHousingExpense(month, year)) || 0;
    const housing = Math.min(defaultHousing, Math.max(oldTotal, 0));
    const otherExpenses = Number((oldTotal - housing).toFixed(10));
    if (entry.vo_chi_tieu !== otherExpenses || entry.vo_tien_nha !== housing) changed = true;
    entry.vo_tien_nha = housing;
    entry.vo_chi_tieu = otherExpenses;
  });
  if (needsVersionBump || changed) data._version = DATA_VERSION;
  return needsVersionBump || changed;
}

function migrateBdsFields() {
  const data = getData();
  let changed = false;
  Object.keys(data).forEach(key => {
    if (!/^\d{4}-\d{2}$/.test(key)) return;
    const entry = data[key];
    if (entry && entry.tra_no_bds && !entry.bds_tong) {
      entry.bds_tu_tien_mat_chong = entry.tra_no_bds;
      entry.bds_tong = entry.tra_no_bds;
      delete entry.tra_no_bds;
      changed = true;
    }
  });
  if (changed) {
    let cm = START_MONTH, cy = START_YEAR;
    while (true) {
      const k = makeKey(cm, cy);
      if (!data[k]) break;
      const opening = getOpeningBalance(data, cm, cy);
      if (opening) recomputeAutoFields(data[k], opening);
      cm++; if (cm > 12) { cm = 1; cy++; }
      if (cy > START_YEAR + 15) break;
    }
    setDataLocal(data);
  }
}

function migrateMetalFields() {
  const data = getData();
  let changed = false;
  const monthKeys = Object.keys(data).filter(k => /^\d{4}-\d{2}$/.test(k));
  const ensureEntry = (entry) => {
    ['dt_vang', 'dt_bac', 'sub_bac_phu_quy', 'sub_bac_trang_suc', 'sub_bac_tienmat', 'sub_vang_tienmat', 'ts_bac', 'vdt_bac', 'ts_phuong'].forEach(f => {
      if (entry[f] == null) { entry[f] = 0; changed = true; }
    });
    const vangDt = (entry.sub_vang_btmc || 0) + (entry.sub_vang_paxg || 0) + (entry.sub_vang_tienmat || 0);
    const vangTong = (entry.sub_vang_cuoi || 0) + vangDt;
    const bacTong = (entry.sub_bac_phu_quy || 0) + (entry.sub_bac_trang_suc || 0) + (entry.sub_bac_tienmat || 0);
    if (entry.ts_vang_dt !== vangDt) { entry.ts_vang_dt = +vangDt.toFixed(1); changed = true; }
    if (entry.ts_vang !== vangTong) { entry.ts_vang = +vangTong.toFixed(1); changed = true; }
    if (entry.ts_bac !== bacTong) { entry.ts_bac = +bacTong.toFixed(1); changed = true; }
    if (entry.vo_tk_nhom == null) {
      const legacy = (entry.vo_dong_phuong || 0) - (entry.vo_nhan_phuong || 0);
      entry.vo_tk_nhom = legacy;
      changed = true;
    }
    ['vo_dong_phuong', 'vo_nhan_phuong', 'vo_phuong_lay', 'phuong_stt_lay'].forEach(f => {
      if (entry[f] != null) { delete entry[f]; changed = true; }
    });
  };
  if (data.initial) ensureEntry(data.initial);
  monthKeys.forEach(k => ensureEntry(data[k]));
  if (data.phuong) { delete data.phuong; changed = true; }
  if (changed) setDataLocal(data);
}

function recascadeAllMonthlyAutoFields() {
  const data = getData();
  let cm = START_MONTH, cy = START_YEAR;
  let hasMonth = false;
  while (true) {
    const k = makeKey(cm, cy);
    if (!data[k]) break;
    hasMonth = true;
    const opening = getOpeningBalance(data, cm, cy);
    if (opening) recomputeAutoFields(data[k], opening);
    cm++;
    if (cm > 12) { cm = 1; cy++; }
    if (cy > START_YEAR + 15) break;
  }
  if (hasMonth) setDataLocal(data);
}

function migratePhuongSplit() {
  const data = getData();
  let changed = false;
  const splitEntry = entry => {
    if (!entry || typeof entry !== 'object') return;
    if (entry.vo_tk_nhom_1 == null) {
      entry.vo_tk_nhom_1 = entry.vo_tk_nhom || 0;
      changed = true;
    }
    if (entry.vo_tk_nhom_2 == null) {
      entry.vo_tk_nhom_2 = 0;
      changed = true;
    }
    const p1 = Number(entry.vo_tk_nhom_1 || 0);
    const p2 = Number(entry.vo_tk_nhom_2 || 0);
    if (entry.vo_tk_nhom_1 !== p1) {
      entry.vo_tk_nhom_1 = p1;
      changed = true;
    }
    if (entry.vo_tk_nhom_2 !== p2) {
      entry.vo_tk_nhom_2 = p2;
      changed = true;
    }
    const total = +(p1 + p2).toFixed(1);
    if (entry.vo_tk_nhom !== total) {
      entry.vo_tk_nhom = total;
      changed = true;
    }
  };

  if (data.initial) {
    if (data.initial.ts_phuong_1 == null) {
      data.initial.ts_phuong_1 = data.initial.ts_phuong || 0;
      changed = true;
    }
    if (data.initial.ts_phuong_2 == null) {
      data.initial.ts_phuong_2 = 0;
      changed = true;
    }
    const p1 = Number(data.initial.ts_phuong_1 || 0);
    const p2 = Number(data.initial.ts_phuong_2 || 0);
    if (data.initial.ts_phuong_1 !== p1) {
      data.initial.ts_phuong_1 = p1;
      changed = true;
    }
    if (data.initial.ts_phuong_2 !== p2) {
      data.initial.ts_phuong_2 = p2;
      changed = true;
    }
    const initialTotal = +(p1 + p2).toFixed(1);
    if (data.initial.ts_phuong !== initialTotal) {
      data.initial.ts_phuong = initialTotal;
      changed = true;
    }
  }

  Object.keys(data).forEach(key => {
    if (/^\d{4}-\d{2}$/.test(key)) splitEntry(data[key]);
  });
  if (changed || Number(data._version) < DATA_VERSION) {
    data._version = DATA_VERSION;
    setDataLocal(data);
  }
}

function migratePhuongBalance() {
  const data = getData();
  let changed = false;
  if (data.initial && data.initial.ts_phuong_1 == null) {
    data.initial.ts_phuong_1 = data.initial.ts_phuong || 0;
    changed = true;
  }
  if (data.initial && data.initial.ts_phuong_2 == null) {
    data.initial.ts_phuong_2 = 0;
    changed = true;
  }
  let cm = START_MONTH, cy = START_YEAR;
  let balance1 = Number(data.initial?.ts_phuong_1 || 0);
  let balance2 = Number(data.initial?.ts_phuong_2 || 0);
  while (true) {
    const k = makeKey(cm, cy);
    if (!data[k]) break;
    balance1 += Number(data[k].vo_tk_nhom_1 || 0);
    balance2 += Number(data[k].vo_tk_nhom_2 || 0);
    const newBal1 = +balance1.toFixed(1);
    const newBal2 = +balance2.toFixed(1);
    const newTotal = +(newBal1 + newBal2).toFixed(1);
    if (data[k].ts_phuong_1 !== newBal1 ||
        data[k].ts_phuong_2 !== newBal2 ||
        data[k].ts_phuong !== newTotal) {
      data[k].ts_phuong_1 = newBal1;
      data[k].ts_phuong_2 = newBal2;
      data[k].ts_phuong = newTotal;
      changed = true;
    }
    cm++;
    if (cm > 12) { cm = 1; cy++; }
    if (cy > START_YEAR + 15) break;
  }
  if (changed) {
    let cm2 = START_MONTH, cy2 = START_YEAR;
    while (true) {
      const k = makeKey(cm2, cy2);
      if (!data[k]) break;
      const opening = getOpeningBalance(data, cm2, cy2);
      if (opening) recomputeAutoFields(data[k], opening);
      cm2++;
      if (cm2 > 12) { cm2 = 1; cy2++; }
      if (cy2 > START_YEAR + 15) break;
    }
    setDataLocal(data);
  }
}

// ===== FILE EXPORT / IMPORT =====
function exportData() {
  const data = getData();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  const d = new Date();
  a.download = `finance-data-${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  showToast('Đã tải xuống file dữ liệu', 'success');
}

function importData() {
  document.getElementById('import-input').click();
}

function handleImportFile(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async function(ev) {
    try {
      const data = JSON.parse(ev.target.result);
      if (typeof data !== 'object' || data === null) throw new Error('Invalid');
      migrateVoHousingExpenseFields(data);
      try {
        await persistData(data);
      } catch {
        showToast('Không lưu được lên WordPress. Kiểm tra mạng và thử lại.', 'error');
        return;
      }
      migratePhuongSplit();
      migratePhuongBalance();
      try {
        localStorage.removeItem(DRAFT_STORAGE_KEY);
        sessionStorage.removeItem(DRAFT_SESSION_LEGACY_KEY);
      } catch (e) {}
      refreshAll();
      document.getElementById('file-status').innerHTML =
        `<span class="file-dot connected"></span> Đã tải: ${file.name}`;
      showToast('Đã nhập dữ liệu từ ' + file.name, 'success');
    } catch {
      showToast('File không hợp lệ — vui lòng chọn file JSON đúng định dạng', 'error');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
}

// ===== UTILITIES =====
function fmt(n) {
  if (n == null || isNaN(n)) return '—';
  return new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 1 }).format(n);
}
function fmtUnit(n) {
  if (n == null || isNaN(n)) return '—';
  return new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 1 }).format(n) + ' tr';
}
function fmtPct(n) {
  if (n == null || isNaN(n) || !isFinite(n)) return '—';
  return (n >= 0 ? '+' : '') + n.toFixed(1) + '%';
}
function showToast(msg, type) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast ' + type + ' show';
  setTimeout(() => t.classList.remove('show'), 2500);
}

// ===== FISCAL YEAR HELPERS =====
function getCalendarYear(fiscalYear, month) {
  return month >= 3 ? fiscalYear : fiscalYear + 1;
}
function getFiscalYear(calMonth, calYear) {
  return calMonth >= 3 ? calYear : calYear - 1;
}
function getSelectedCalendarYear() {
  const fy = parseInt(document.getElementById('sel-year').value);
  const m = parseInt(document.getElementById('sel-month').value);
  return getCalendarYear(fy, m);
}
function updateFiscalRangeLabel() {
  const y = parseInt(document.getElementById('sel-year').value) || START_YEAR;
  const el = document.getElementById('fiscal-range');
  if (el) el.textContent = `(T3/${y} – T2/${y + 1})`;
}

// ===== CALC ENGINE (pure functions, no DOM — see FORMULAS-V4.md) =====
const CalcEngine = {
  // FORMULAS-V4.md §1 — Phân Bổ Thu Nhập Chồng
  chenhLech(thuNhap, expenses) {
    return +(thuNhap - expenses.reduce((s, v) => s + v, 0)).toFixed(1);
  },

  // FORMULAS-V4.md §2 — Phân Bổ Thu Nhập Vợ
  voSection(voLuong, chiGiaDinh, voChi, voTienNha, voTietKiem, voTkNhom) {
    const voChongCk = +chiGiaDinh.toFixed(1);
    const voThuNhap = +(voLuong + voChongCk).toFixed(1);
    const voChenhLech = +(voThuNhap - voChi - voTienNha - voTietKiem - voTkNhom).toFixed(1);
    return { vo_chong_ck: voChongCk, vo_thu_nhap: voThuNhap, vo_chenh_lech: voChenhLech };
  },

  // FORMULAS-V4.md §3 — BĐS Tổng
  bdsTong(sources) {
    return +(sources.reduce((s, v) => s + v, 0)).toFixed(1);
  },

  // FORMULAS-V4.md §4 — Tiền Mặt Cuối Tháng
  tienMatCuoiThang(opening, chenhLech, voChenhLech, bdsTMChong, bdsTMVo) {
    const sub_tienmat_vo = +((opening.sub_tienmat_vo || 0) + voChenhLech - bdsTMVo).toFixed(1);
    const sub_tienmat_chong = +((opening.sub_tienmat_chong || 0) + chenhLech - bdsTMChong).toFixed(1);
    const ts_tien_mat = +(sub_tienmat_vo + sub_tienmat_chong).toFixed(1);
    return { sub_tienmat_vo, sub_tienmat_chong, ts_tien_mat };
  },

  // FORMULAS-V4.md §5 — Dự Phòng & TK Gửi KH Khác
  duPhongTienGui(opening, totalSavings, bdsDP, bdsTG) {
    const dpAfterBds = (opening.ts_du_phong || 0) - bdsDP;
    const tgAfterBds = (opening.ts_tien_gui || 0) - bdsTG;
    const savings = totalSavings || 0;
    if (dpAfterBds >= DU_PHONG_TARGET) {
      return {
        ts_du_phong: +dpAfterBds.toFixed(1),
        ts_tien_gui: +(tgAfterBds + savings).toFixed(1),
      };
    }
    const roomInDP = DU_PHONG_TARGET - dpAfterBds;
    const toDP = Math.min(savings, roomInDP);
    return {
      ts_du_phong: +(dpAfterBds + toDP).toFixed(1),
      ts_tien_gui: +(tgAfterBds + savings - toDP).toFixed(1),
    };
  },

  // FORMULAS-V4.md §6 — TK Phường/Hụi
  phuong(opening, voTkNhom1, voTkNhom2) {
    const ts_phuong_1 = +(Number(opening.ts_phuong_1 ?? opening.ts_phuong ?? 0) + Number(voTkNhom1 || 0)).toFixed(1);
    const ts_phuong_2 = +(Number(opening.ts_phuong_2 || 0) + Number(voTkNhom2 || 0)).toFixed(1);
    return {
      ts_phuong_1,
      ts_phuong_2,
      ts_phuong: +(ts_phuong_1 + ts_phuong_2).toFixed(1),
    };
  },

  // FORMULAS-V4.md §7 — Vốn Đầu Tư Cuối Tháng
  vonDauTu(opening, entry) {
    const result = {};
    CAPITAL_FIELDS.forEach(vdtField => {
      let total = opening[vdtField] || 0;
      VDT_ADD_MAP[vdtField].forEach(mf => { total += entry[mf] || 0; });
      VDT_SUB_MAP[vdtField].forEach(mf => { total -= entry[mf] || 0; });
      result[vdtField] = +total.toFixed(1);
    });
    return result;
  },

  // FORMULAS-V4.md §1–7 combined — Recompute all auto fields for a month entry.
  // Used by both form live-update and data-layer save/cascade.
  computeAll(entry, opening) {
    const result = {};

    // §1 Chênh lệch chồng
    result.chenh_lech = this.chenhLech(
      entry.thu_nhap || 0,
      EXPENSE_FIELDS.map(f => entry[f] || 0)
    );

    // §2 Vợ section
    const voTkNhom1 = Number(entry.vo_tk_nhom_1 ?? entry.vo_tk_nhom ?? 0);
    const voTkNhom2 = Number(entry.vo_tk_nhom_2 || 0);
    const voTkNhom = +(voTkNhom1 + voTkNhom2).toFixed(1);
    result.vo_tk_nhom = voTkNhom;
    const vo = this.voSection(
      entry.vo_luong || 0,
      entry.chi_gia_dinh || 0,
      entry.vo_chi_tieu || 0,
      entry.vo_tien_nha || 0,
      entry.vo_tiet_kiem || 0,
      voTkNhom
    );
    result.vo_chong_ck = vo.vo_chong_ck;
    result.vo_thu_nhap = vo.vo_thu_nhap;
    result.vo_chenh_lech = vo.vo_chenh_lech;

    // §3 BĐS tổng
    result.bds_tong = this.bdsTong(BDS_SOURCE_FIELDS.map(f => entry[f] || 0));

    // §4 Tiền mặt cuối tháng
    const cash = this.tienMatCuoiThang(
      opening,
      result.chenh_lech,
      result.vo_chenh_lech,
      entry.bds_tu_tien_mat_chong || 0,
      entry.bds_tu_tien_mat_vo || 0
    );
    result.sub_tienmat_vo = cash.sub_tienmat_vo;
    result.sub_tienmat_chong = cash.sub_tienmat_chong;
    result.ts_tien_mat = cash.ts_tien_mat;

    // §5 Dự phòng & TK gửi
    const totalSavings = (entry.tiet_kiem || 0) + (entry.vo_tiet_kiem || 0);
    const dp = this.duPhongTienGui(
      opening, totalSavings,
      entry.bds_tu_du_phong || 0,
      entry.bds_tu_tien_gui || 0
    );
    result.ts_du_phong = dp.ts_du_phong;
    result.ts_tien_gui = dp.ts_tien_gui;

    // §6 TK Phường
    const phuong = this.phuong(opening, voTkNhom1, voTkNhom2);
    result.ts_phuong_1 = phuong.ts_phuong_1;
    result.ts_phuong_2 = phuong.ts_phuong_2;
    result.ts_phuong = phuong.ts_phuong;

    // §7 Vốn đầu tư
    const vdt = this.vonDauTu(opening, entry);
    Object.assign(result, vdt);

    return result;
  },
};

// ===== OPENING BALANCE (FORMULAS-V4.md §9) =====
function getOpeningBalance(monthOrData, yearOrMonth, maybeYear) {
  let data, month, year;
  if (typeof monthOrData === 'object' && monthOrData !== null && !Array.isArray(monthOrData)) {
    data = monthOrData;
    month = yearOrMonth;
    year = maybeYear;
  } else {
    data = getData();
    month = monthOrData;
    year = yearOrMonth;
  }
  if (month === START_MONTH && year === START_YEAR) {
    return data.initial || null;
  }
  let prevM = month - 1, prevY = year;
  if (prevM < 1) { prevM = 12; prevY--; }
  const prevData = data[makeKey(prevM, prevY)];
  if (!prevData) return null;
  const opening = {};
  OPENING_FIELDS.forEach(f => { opening[f] = prevData[f] || 0; });
  return opening;
}

// ===== FORM I/O (DOM ↔ CalcEngine bridge) =====
function getAllMonthlyFieldIds() {
  return Array.from(document.querySelectorAll('#finance-form input[id], #finance-form textarea[id]')).map(el => el.id).filter(Boolean);
}

function readFormValues() {
  const entry = {};
  getAllMonthlyFieldIds().forEach(f => {
    const el = document.getElementById(f);
    if (!el) return;
    if (el.tagName === 'TEXTAREA') entry[f] = el.value || '';
    else entry[f] = el.value !== '' ? parseFloat(el.value) : 0;
  });
  entry.vo_tk_nhom = +((entry.vo_tk_nhom_1 || 0) + (entry.vo_tk_nhom_2 || 0)).toFixed(1);
  return entry;
}

function writeFormResults(results) {
  const COMPUTED_WITH_LABEL = ['ts_tien_mat', 'ts_du_phong', 'ts_tien_gui', 'ts_phuong', 'ts_phuong_1', 'ts_phuong_2'];
  Object.keys(results).forEach(f => {
    const el = document.getElementById(f);
    if (el) el.value = typeof results[f] === 'number' ? results[f].toFixed(1) : results[f];
  });
  COMPUTED_WITH_LABEL.forEach(f => {
    if (results[f] == null) return;
    const lbl = document.getElementById('lbl_' + f);
    if (lbl) lbl.textContent = '= ' + (+results[f]).toFixed(1) + ' tr';
  });
  if (results.ts_tien_gui != null && results.ts_phuong != null) {
    updateTkKhacTotalLabel(results.ts_tien_gui, results.ts_phuong, false);
  }
}

function updateTkKhacTotalLabel(tg, phuong, prefix) {
  const total = (tg || 0) + (phuong || 0);
  const lbl = document.getElementById(prefix ? 'lbl_init_ts_tk_khac_tong' : 'lbl_ts_tk_khac_tong');
  if (lbl) lbl.textContent = '= ' + total.toFixed(1) + ' tr';
}

// ===== FORM LIVE-CALC (single entry point for all auto-calc) =====
function updateFormCalcs() {
  const m = parseInt(document.getElementById('sel-month').value);
  const y = getSelectedCalendarYear();
  if (!m || isNaN(y)) return;
  const opening = getOpeningBalance(m, y);
  const values = readFormValues();
  const results = CalcEngine.computeAll(values, opening || {});
  writeFormResults(results);
}

// ===== MONTHLY FORM AUTO-SUM =====
function recalcMonthlySum(targetId) {
  const subs = document.querySelectorAll(`#finance-form input[data-sum="${targetId}"]`);
  const total = Array.from(subs).reduce((s, el) => s + (parseFloat(el.value) || 0), 0);
  const target = document.getElementById(targetId);
  if (target) target.value = total.toFixed(1);
  const lbl = document.getElementById('lbl_' + targetId);
  if (lbl) lbl.textContent = '= ' + total.toFixed(1) + ' tr';
}

function recalcMonthlyCryptoCoinTotals(wallet) {
  const prefix = wallet === 'm_asset' ? 'sub_crypto' : 'sub_vdt_crypto';
  ['btc', 'eth'].forEach(coin => {
    const inputs = document.querySelectorAll(`#finance-form input[data-wallet="${wallet}"][data-coin="${coin}"]`);
    const total = Array.from(inputs).reduce((s, el) => s + (parseFloat(el.value) || 0), 0);
    const el = document.getElementById(prefix + '_total_' + coin);
    if (el) el.value = total.toFixed(1);
  });
}

function recalcAllMonthlySums() {
  const targets = new Set();
  document.querySelectorAll('#finance-form input[data-sum]').forEach(inp => targets.add(inp.dataset.sum));
  targets.forEach(t => recalcMonthlySum(t));
  recalcMonthlyCryptoCoinTotals('m_asset');
  recalcMonthlyCryptoCoinTotals('m_capital');
  recalcVangDt();
}

function recalcVangDt() {
  const btmc = parseFloat(document.getElementById('sub_vang_btmc').value) || 0;
  const paxg = parseFloat(document.getElementById('sub_vang_paxg').value) || 0;
  const tm = parseFloat(document.getElementById('sub_vang_tienmat').value) || 0;
  const el = document.getElementById('ts_vang_dt');
  if (el) el.value = (btmc + paxg + tm).toFixed(1);
}

// ===== DATA-LAYER CASCADE (FORMULAS-V4.md §10) =====
function recomputeAutoFields(entry, opening) {
  const results = CalcEngine.computeAll(entry, opening);
  Object.assign(entry, results);
}

function cascadeUpdate(data, fromMonth, fromYear) {
  const keys = [];
  Object.keys(data).forEach(k => {
    if (!/^\d{4}-\d{2}$/.test(k)) return;
    const [y, mo] = k.split('-').map(Number);
    keys.push({ key: k, year: y, month: mo });
  });
  keys.sort((a, b) => a.year !== b.year ? a.year - b.year : a.month - b.month);

  for (let i = 0; i < keys.length; i++) {
    const { key, year, month } = keys[i];
    const isAfter = year > fromYear || (year === fromYear && month > fromMonth);
    if (!isAfter) continue;
    const opening = getOpeningBalance(data, month, year);
    if (!opening) continue;
    recomputeAutoFields(data[key], opening);
  }
}

// ===== DRAFT & FORM PERSISTENCE =====
function getMonthDrafts() {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    const o = raw ? JSON.parse(raw) : {};
    if (typeof o === 'object' && o !== null) return o;
  } catch {}
  try {
    const oldRaw = sessionStorage.getItem(DRAFT_SESSION_LEGACY_KEY);
    const old = oldRaw ? JSON.parse(oldRaw) : {};
    if (typeof old === 'object' && old !== null) {
      setMonthDrafts(old);
      sessionStorage.removeItem(DRAFT_SESSION_LEGACY_KEY);
      return old;
    }
  } catch {}
  return {};
}

function setMonthDrafts(map) {
  try {
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(map));
  } catch {}
}

function clearMonthDraft(key) {
  const d = getMonthDrafts();
  if (!d[key]) return;
  delete d[key];
  setMonthDrafts(d);
}

function updateDraftIndicator(show) {
  const el = document.getElementById('draft-indicator');
  if (el) el.style.display = show ? 'inline-block' : 'none';
}

function applyEntryToForm(entry) {
  if (!entry) return;
  entry = { ...entry };
  const month = parseInt(document.getElementById('sel-month').value);
  const year = getSelectedCalendarYear();
  splitLegacyVoHousingExpense(entry, month, year);
  const allIds = getAllMonthlyFieldIds();
  allIds.forEach(f => {
    const el = document.getElementById(f);
    if (!el) return;
    if (el.tagName === 'TEXTAREA') {
      el.value = entry[f] != null ? String(entry[f]) : '';
    } else {
      const v = entry[f];
      el.value = v != null && v !== '' ? v : '';
    }
  });
}

function collectMonthEntryFromForm() {
  const entry = readFormValues();
  const m = parseInt(document.getElementById('sel-month').value);
  const y = getSelectedCalendarYear();
  const opening = getOpeningBalance(m, y);
  if (opening) recomputeAutoFields(entry, opening);
  return entry;
}

async function saveMonthDraft() {
  recalcAllMonthlySums();
  updateFormCalcs();
  const m = parseInt(document.getElementById('sel-month').value);
  const y = getSelectedCalendarYear();
  if (!m || isNaN(y)) return;
  const key = makeKey(m, y);
  const entry = collectMonthEntryFromForm();
  const drafts = getMonthDrafts();
  drafts[key] = entry;
  setMonthDrafts(drafts);
  updateDraftIndicator(true);
  showToast('Đã lưu nháp (chưa áp dụng — Dashboard và các tháng sau chưa cập nhật)', 'success');
}

// ===== VĐT HISTORICAL COMPUTATION (for dashboard) =====
function computeVdtForMonth(targetMonth, targetYear) {
  const data = getData();
  const initial = data.initial || {};
  const result = {};

  CAPITAL_FIELDS.forEach(vdtField => {
    const addFields = VDT_ADD_MAP[vdtField];
    const subFields = VDT_SUB_MAP[vdtField];
    let total = initial[vdtField] || 0;

    let cm = START_MONTH, cy = START_YEAR;
    while (cy < targetYear || (cy === targetYear && cm <= targetMonth)) {
      const entry = data[makeKey(cm, cy)];
      if (entry) {
        addFields.forEach(mf => { total += entry[mf] || 0; });
        subFields.forEach(mf => { total -= entry[mf] || 0; });
      }
      cm++;
      if (cm > 12) { cm = 1; cy++; }
    }

    result[vdtField] = total;
  });
  return result;
}

function enrichEntriesWithVdt(entries) {
  entries.forEach(e => {
    if (e.data) {
      const vdt = computeVdtForMonth(e.month, e.calYear);
      CAPITAL_FIELDS.forEach(f => { e.data[f] = vdt[f]; });
    }
  });
}

// ===== FORM VALIDATION =====
function validateForm() {
  document.querySelectorAll('#finance-form input.error').forEach(el => el.classList.remove('error'));
  const thuNhap = document.getElementById('thu_nhap');
  if (!thuNhap.value || thuNhap.value === '') {
    thuNhap.classList.add('error');
    showToast('Vui lòng nhập thu nhập', 'error');
    thuNhap.focus();
    return false;
  }
  return true;
}

// ===== MONTH SELECTOR =====
function updateMonthOptions() {
  const fy = parseInt(document.getElementById('sel-year').value) || START_YEAR;
  const sel = document.getElementById('sel-month');
  const currentVal = parseInt(sel.value);
  const data = getData();

  sel.innerHTML = '';
  FISCAL_MONTHS.forEach(m => {
    const cy = getCalendarYear(fy, m);
    const opt = document.createElement('option');
    opt.value = m;
    const hasData = !!data[makeKey(m, cy)];
    opt.textContent = MONTHS_VI[m - 1] + (hasData ? '  \u2713' : '');
    sel.appendChild(opt);
  });

  if (FISCAL_MONTHS.includes(currentVal)) {
    sel.value = currentVal;
  } else {
    sel.value = FISCAL_MONTHS[0];
  }
  updateFiscalRangeLabel();
}

function initMonthSelector() {
  const now = new Date();
  let calYear = now.getFullYear();
  let calMonth = now.getMonth() + 1;
  let fiscalYear = getFiscalYear(calMonth, calYear);
  if (fiscalYear < START_YEAR) {
    fiscalYear = START_YEAR;
    calMonth = START_MONTH;
  }
  document.getElementById('sel-year').value = fiscalYear;
  updateMonthOptions();
  document.getElementById('sel-month').value = calMonth;
}

// ===== FORM MODE =====
const ALWAYS_COMPUTED = ['chenh_lech','vo_chong_ck','vo_thu_nhap','vo_chenh_lech',
  'sub_tienmat_vo','sub_tienmat_chong','ts_du_phong','ts_tien_gui','ts_phuong','ts_phuong_1','ts_phuong_2',
  'bds_tong', ...CAPITAL_FIELDS];

function setFormMode(mode) {
  formMode = mode;
  const inputs = document.querySelectorAll('#finance-form input[type="number"]:not(.computed)');
  const isReadonly = (mode === 'view');
  inputs.forEach(inp => { inp.readOnly = isReadonly; });
  document.querySelectorAll('#finance-form textarea.form-note').forEach(ta => { ta.readOnly = isReadonly; });

  ALWAYS_COMPUTED.forEach(f => {
    const el = document.getElementById(f);
    if (el) { el.readOnly = true; el.classList.add('computed'); }
  });

  document.getElementById('btn-save').style.display = mode === 'new' ? '' : 'none';
  document.getElementById('btn-save-draft').style.display = mode === 'new' ? '' : 'none';
  document.getElementById('btn-update').style.display = mode === 'view' ? '' : 'none';
  document.getElementById('btn-save-update').style.display = mode === 'edit' ? '' : 'none';
  document.getElementById('btn-cancel-edit').style.display = mode === 'edit' ? '' : 'none';
  document.getElementById('btn-delete').style.display = mode !== 'new' ? '' : 'none';

  const badge = document.getElementById('mode-indicator');
  if (mode === 'new') {
    badge.textContent = 'Nhập mới';
    badge.className = 'mode-badge mode-new';
  } else if (mode === 'view') {
    badge.textContent = 'Đã có dữ liệu';
    badge.className = 'mode-badge mode-view';
  } else {
    badge.textContent = 'Đang chỉnh sửa';
    badge.className = 'mode-badge mode-edit';
  }
}

function loadFormForMonth() {
  const m = parseInt(document.getElementById('sel-month').value);
  const y = getSelectedCalendarYear();
  if (!m || isNaN(y)) return;

  document.querySelectorAll('#finance-form input.error').forEach(el => el.classList.remove('error'));

  const data = getData();
  const key = makeKey(m, y);
  const entry = data[key];
  const draftEntry = getMonthDrafts()[key];
  const allIds = getAllMonthlyFieldIds();
  if (draftEntry) {
    applyEntryToForm(draftEntry);
    updateDraftIndicator(true);
    if (entry) setFormMode('edit');
    else setFormMode('new');
  } else if (entry) {
    applyEntryToForm(entry);
    updateDraftIndicator(false);
    setFormMode('view');
  } else {
    allIds.forEach(f => {
      const el = document.getElementById(f);
      if (el && !el.classList.contains('computed') && el.type !== 'hidden') el.value = '';
    });
    document.getElementById('vo_tien_nha').value = getDefaultVoHousingExpense(m, y);
    updateDraftIndicator(false);
    setFormMode('new');
  }
  recalcAllMonthlySums();
  updateFormCalcs();
}

async function saveMonthData() {
  recalcAllMonthlySums();
  updateFormCalcs();
  if (!validateForm()) return;

  const m = parseInt(document.getElementById('sel-month').value);
  const y = getSelectedCalendarYear();
  const data = getData();
  const key = makeKey(m, y);
  const entry = collectMonthEntryFromForm();

  data[key] = entry;
  cascadeUpdate(data, m, y);
  try {
    await persistData(data);
  } catch {
    showToast('Không lưu được lên WordPress. Kiểm tra mạng và thử lại.', 'error');
    return;
  }
  clearMonthDraft(key);
  updateDraftIndicator(false);
  showToast(`Đã lưu ${MONTHS_VI[m - 1]} ${y}`, 'success');
  updateMonthOptions();
  setFormMode('view');
}

async function deleteMonth() {
  const m = parseInt(document.getElementById('sel-month').value);
  const y = getSelectedCalendarYear();
  if (!confirm(`Xoá dữ liệu ${MONTHS_VI[m - 1]} ${y}?`)) return;
  const data = getData();
  const key = makeKey(m, y);
  const backup = data[key];
  delete data[key];
  clearMonthDraft(key);
  try {
    await persistData(data);
  } catch {
    if (backup !== undefined) data[key] = backup;
    showToast('Không xoá được trên WordPress. Kiểm tra mạng và thử lại.', 'error');
    return;
  }
  updateMonthOptions();
  loadFormForMonth();
  showToast('Đã xoá', 'error');
}

// ===== SNAPSHOT =====
// ===== SNAPSHOT AUTO-SUM =====
function recalcSnapshotSum(targetId) {
  const subs = document.querySelectorAll(`#snapshot-form input[data-sum="${targetId}"]`);
  const total = Array.from(subs).reduce((s, el) => s + (parseFloat(el.value) || 0), 0);
  const target = document.getElementById(targetId);
  if (target) target.value = total.toFixed(1);
  const lbl = document.getElementById('lbl_' + targetId);
  if (lbl) lbl.textContent = '= ' + total.toFixed(1) + ' tr';
}

function recalcCryptoCoinTotals(wallet) {
  const prefix = wallet === 'asset' ? 'init_sub_crypto' : 'init_sub_vdt_crypto';
  ['btc', 'eth'].forEach(coin => {
    const inputs = document.querySelectorAll(`#snapshot-form input[data-wallet="${wallet}"][data-coin="${coin}"]`);
    const total = Array.from(inputs).reduce((s, el) => s + (parseFloat(el.value) || 0), 0);
    const el = document.getElementById(prefix + '_total_' + coin);
    if (el) el.value = total.toFixed(1);
  });
}

function recalcAllSnapshotSums() {
  const targets = new Set();
  document.querySelectorAll('#snapshot-form input[data-sum]').forEach(inp => targets.add(inp.dataset.sum));
  targets.forEach(t => recalcSnapshotSum(t));
  recalcCryptoCoinTotals('asset');
  recalcCryptoCoinTotals('capital');
  recalcSnapshotVangDt();
  updateTkKhacTotalLabel(
    parseFloat(document.getElementById('init_ts_tien_gui')?.value) || 0,
    parseFloat(document.getElementById('init_ts_phuong')?.value) || 0,
    true
  );
}

function recalcSnapshotVangDt() {
  const btmc = parseFloat(document.getElementById('init_sub_vang_btmc').value) || 0;
  const paxg = parseFloat(document.getElementById('init_sub_vang_paxg').value) || 0;
  const tm = parseFloat(document.getElementById('init_sub_vang_tienmat').value) || 0;
  const el = document.getElementById('init_ts_vang_dt');
  if (el) el.value = (btmc + paxg + tm).toFixed(1);
}

function getSnapMonth() { return parseInt(document.getElementById('snap-month').value); }
function getSnapYear() {
  const fy = parseInt(document.getElementById('snap-year').value);
  const m = getSnapMonth();
  return getCalendarYear(fy, m);
}

function isFirstMonth(m, y) {
  return m === START_MONTH && y === START_YEAR;
}

function initSnapMonthSelector() {
  const now = new Date();
  let calYear = now.getFullYear();
  let calMonth = now.getMonth() + 1;
  let fiscalYear = getFiscalYear(calMonth, calYear);
  if (fiscalYear < START_YEAR) { fiscalYear = START_YEAR; calMonth = START_MONTH; }
  document.getElementById('snap-year').value = fiscalYear;
  updateSnapMonthOptions();
  document.getElementById('snap-month').value = calMonth;
}

function updateSnapMonthOptions() {
  const fy = parseInt(document.getElementById('snap-year').value) || START_YEAR;
  const sel = document.getElementById('snap-month');
  const currentVal = parseInt(sel.value);
  const data = getData();
  sel.innerHTML = '';
  FISCAL_MONTHS.forEach(m => {
    const cy = getCalendarYear(fy, m);
    const isFirst = (m === START_MONTH && fy === START_YEAR);
    const hasData = isFirst
      ? !!(data.initial && Object.values(data.initial).some(v => v != null && v !== ''))
      : !!getOpeningBalance(m, cy);
    const opt = document.createElement('option');
    opt.value = m;
    opt.textContent = MONTHS_VI[m - 1] + (hasData ? '  ✓' : '');
    sel.appendChild(opt);
  });
  if (FISCAL_MONTHS.includes(currentVal)) sel.value = currentVal;
  else sel.value = FISCAL_MONTHS[0];
  const rng = document.getElementById('snap-fiscal-range');
  if (rng) rng.textContent = `(T3/${fy} – T2/${fy + 1})`;
}

function setSnapshotFormMode(mode) {
  const hasSaved = !!(getData().initial && Object.keys(getData().initial).length > 0);
  const isEdit = (mode === 'edit') || !hasSaved;
  document.querySelectorAll('#snapshot-form input[id^="init_"]').forEach(inp => {
    if (inp.type === 'hidden') return;
    inp.readOnly = !isEdit;
    if (isEdit) inp.classList.remove('computed'); else inp.classList.add('computed');
  });
  const btnSave = document.getElementById('btn-snap-save');
  const btnEdit = document.getElementById('btn-snap-edit');
  if (btnSave) btnSave.style.display = isEdit ? '' : 'none';
  if (btnEdit) {
    btnEdit.style.display = hasSaved ? '' : 'none';
    btnEdit.disabled = !hasSaved || isEdit;
  }
}

function loadSnapshotForm() {
  const m = getSnapMonth();
  const y = getSnapYear();
  const first = isFirstMonth(m, y);
  const snapMode = document.getElementById('snap-mode');
  const noData = document.getElementById('snap-no-data');
  const form = document.getElementById('snapshot-form');
  const title = document.getElementById('snapshot-title');
  const desc = document.getElementById('snapshot-desc');

  title.textContent = `Số Dư Đầu Kỳ — ${String(m).padStart(2,'0')}/${y}`;

  if (first) {
    const data = getData();
    const initial = data.initial || {};
    const hasSaved = initial && Object.values(initial).some(v => v != null && v !== '');
    document.querySelectorAll('#snapshot-form input[id^="init_"]').forEach(inp => {
      const key = inp.id.replace('init_', '');
      if (inp.type === 'hidden') return;
      inp.value = initial[key] != null ? initial[key] : '';
    });
    recalcAllSnapshotSums();
    desc.textContent = hasSaved ? 'Số dư đã lưu. Bấm Cập Nhật để chỉnh sửa.' : 'Nhập chi tiết tài sản và vốn đầu tư tại thời điểm đầu tháng. Đơn vị: Triệu VNĐ';
    snapMode.textContent = hasSaved ? 'Đã lưu' : 'Chưa lưu';
    snapMode.className = hasSaved ? 'mode-badge mode-view' : 'mode-badge mode-new';
    noData.style.display = 'none';
    form.style.display = '';
    document.getElementById('snap-form-actions').style.display = '';
    setSnapshotFormMode(hasSaved ? 'view' : 'edit');
  } else {
    const opening = getOpeningBalance(m, y);
    if (!opening) {
      noData.style.display = '';
      form.style.display = 'none';
      snapMode.textContent = 'Chưa có dữ liệu';
      snapMode.className = 'mode-badge mode-new';
      desc.textContent = 'Cần nhập Data Entry cho tháng trước để tính đầu kỳ tháng này.';
      return;
    }
    document.querySelectorAll('#snapshot-form input[id^="init_"]').forEach(inp => {
      const key = inp.id.replace('init_', '');
      if (inp.type === 'hidden') return;
      inp.value = opening[key] != null ? opening[key] : 0;
      inp.readOnly = true;
      inp.classList.add('computed');
    });
    recalcAllSnapshotSums();
    desc.textContent = 'Tự động tính từ dữ liệu cuối tháng trước. Đơn vị: Triệu VNĐ';
    snapMode.textContent = 'Tự động';
    snapMode.className = 'mode-badge mode-view';
    noData.style.display = 'none';
    form.style.display = '';
    document.querySelector('#snapshot-form .form-actions').style.display = 'none';
  }
}

async function saveSnapshot() {
  const m = getSnapMonth();
  const y = getSnapYear();
  if (!isFirstMonth(m, y)) {
    showToast('Chỉ có thể chỉnh sửa số dư đầu kỳ tháng đầu tiên', 'error');
    return;
  }

  const visibleInputs = document.querySelectorAll('#snapshot-form input[id^="init_"]:not([type="hidden"])');
  const empty = [];
  visibleInputs.forEach(inp => {
    inp.classList.remove('error');
    if (inp.value === '') {
      empty.push(inp.id);
      inp.classList.add('error');
    }
  });
  if (empty.length > 0) {
    showToast('Vui lòng nhập đầy đủ tất cả các trường', 'error');
    document.getElementById(empty[0]).focus();
    return;
  }

  recalcAllSnapshotSums();
  const data = getData();
  const initial = {};
  document.querySelectorAll('#snapshot-form input[id^="init_"]').forEach(inp => {
    const key = inp.id.replace('init_', '');
    initial[key] = parseFloat(inp.value) || 0;
  });
  data.initial = initial;

  const firstKey = makeKey(START_MONTH, START_YEAR);
  if (data[firstKey]) {
    recomputeAutoFields(data[firstKey], initial);
  }
  cascadeUpdate(data, START_MONTH, START_YEAR);
  try {
    await persistData(data);
  } catch {
    showToast('Không lưu được lên WordPress. Kiểm tra mạng và thử lại.', 'error');
    return;
  }
  showToast('Đã lưu số dư đầu kỳ', 'success');
  updateSnapMonthOptions();
  setSnapshotFormMode('view');
}

// ===== VIEW SWITCHING =====
function switchView(view) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('view-' + view).classList.add('active');
  document.querySelector(`.nav-tab[data-view="${view}"]`).classList.add('active');
  if (view === 'dashboard') renderDashboard();
  if (view === 'bds') renderBdsTab();
  if (view === 'snapshot') { applySnapSelection(); updateSnapMonthOptions(); loadSnapshotForm(); }
  if (view === 'input') { applyInputSelection(); updateMonthOptions(); loadFormForMonth(); }
}

function refreshAll() {
  updateMonthOptions();
  loadFormForMonth();
  updateSnapMonthOptions();
  loadSnapshotForm();
}

// ===== DASHBOARD =====
function getYears() {
  const data = getData();
  const years = new Set();
  Object.keys(data).forEach(k => {
    if (k === 'initial' || k === '_version') return;
    const parts = k.split('-');
    const calYear = parseInt(parts[0]);
    const calMonth = parseInt(parts[1]);
    if (!isNaN(calYear) && !isNaN(calMonth)) {
      years.add(getFiscalYear(calMonth, calYear));
    }
  });
  if (data.initial) years.add(START_YEAR);
  if (!years.size) {
    const now = new Date();
    years.add(getFiscalYear(now.getMonth() + 1, now.getFullYear()));
  }
  return [...years].sort();
}

function initYearFilter() {
  const sel = document.getElementById('dash-year');
  const years = getYears();
  const prev = sel.value;
  sel.innerHTML = '';
  const allOption = document.createElement('option');
  allOption.value = 'all';
  allOption.textContent = 'Toàn thời gian';
  sel.appendChild(allOption);
  years.forEach(y => {
    const opt = document.createElement('option');
    opt.value = y; opt.textContent = `${y}–${y + 1}`;
    sel.appendChild(opt);
  });
  sel.value = prev === 'all' || years.includes(parseInt(prev)) ? prev : years[years.length - 1];
}

function getYearEntries(fiscalYear) {
  const data = getData();
  const entries = [];
  FISCAL_MONTHS.forEach(m => {
    const cy = getCalendarYear(fiscalYear, m);
    entries.push({ month: m, calYear: cy, data: data[makeKey(m, cy)] || null });
  });
  return entries;
}

function getAllEntries() {
  const data = getData();
  const months = Object.keys(data)
    .filter(key => /^\d{4}-(0[1-9]|1[0-2])$/.test(key))
    .map(key => {
      const [year, month] = key.split('-').map(Number);
      return { year, month };
    })
    .sort((a, b) => a.year !== b.year ? a.year - b.year : a.month - b.month);
  if (!months.length) return [];

  const first = months[0];
  const last = months[months.length - 1];
  const entries = [];
  let year = first.year;
  let month = first.month;
  while (year < last.year || (year === last.year && month <= last.month)) {
    entries.push({ month, calYear: year, data: data[makeKey(month, year)] || null });
    month++;
    if (month > 12) { month = 1; year++; }
  }
  return entries;
}

function getDashboardMonthLabel(entry, allTime) {
  return allTime ? `${MONTHS_SHORT[entry.month - 1]}/${entry.calYear}` : MONTHS_SHORT[entry.month - 1];
}

let dashboardAllTimeLayout = false;
const allTimeTablePlaceholders = new Map();

function setDashboardTableLayout(allTime) {
  const details = document.getElementById('all-time-details');
  const detailsContent = document.getElementById('all-time-details-content');
  if (!allTime) {
    allTimeTablePlaceholders.forEach((placeholder, section) => placeholder.replaceWith(section));
    allTimeTablePlaceholders.clear();
    details.open = false;
    details.style.display = 'none';
    dashboardAllTimeLayout = false;
    return;
  }

  details.style.display = '';
  if (!dashboardAllTimeLayout) details.open = false;
  ['table-thuchi-chong', 'table-thuchi-vo', 'table-assets', 'table-capital', 'table-performance'].forEach(id => {
    const section = document.getElementById(id).closest('.data-table-section');
    if (allTimeTablePlaceholders.has(section)) return;
    const placeholder = document.createComment('Dashboard table position');
    section.parentNode.insertBefore(placeholder, section);
    allTimeTablePlaceholders.set(section, placeholder);
    detailsContent.appendChild(section);
  });
  dashboardAllTimeLayout = true;
}

function renderDashboard() {
  initYearFilter();
  const selection = document.getElementById('dash-year').value;
  const allTime = selection === 'all';
  const year = allTime ? null : parseInt(selection);
  const entries = allTime ? getAllEntries() : getYearEntries(year);
  setDashboardTableLayout(allTime);
  const data = getData();
  const initial = data.initial || null;
  enrichEntriesWithVdt(entries);

  const hasInitial = initial && Object.values(initial).some(v => v != null && v > 0);
  const hasMonthly = entries.some(e => e.data !== null);
  const hasData = hasMonthly || ((allTime || year === START_YEAR) && hasInitial);

  document.querySelector('label[for="dash-year"]').textContent = allTime ? 'Khoảng thời gian:' : 'Năm TC:';
  document.getElementById('empty-msg').style.display = hasData ? 'none' : 'block';
  document.getElementById('dash-populated').style.display = hasData ? 'block' : 'none';
  if (!hasData) return;

  const filled = entries.filter(e => e.data);

  renderSummaryCards(filled, initial, year, allTime);
  // renderBdsRoadmap(filled); // tạm ẩn Lộ Trình BĐS
  renderStackedChart(entries, initial, year, allTime);
  renderDonutChart(filled, initial, year, allTime);
  renderPerfChart(entries, initial, year, allTime);
  renderCryptoDonut(filled, initial, year, allTime);
  renderStockDonut(filled, initial, year, allTime);
  renderThuChiFamilyChart(entries, allTime);
  renderEmergencyFundChart(entries, allTime);
  renderAssetMixChart(entries, initial, year, allTime);
  renderThuChiChongTable(entries, allTime);
  renderThuChiVoTable(entries, allTime);
  renderAssetTable(entries, initial, year, allTime);
  renderCapitalTable(entries, initial, year, allTime);
  renderPerformanceTable(entries, initial, year, allTime);
}

function renderSummaryCards(filled, initial, year, allTime = false) {
  if (!filled.length && !initial) return;
  const latest = filled.length ? filled[filled.length - 1].data : null;
  const src = latest || initial;

  const totalIncome = filled.reduce((sum, e) => sum + getHouseholdMonthlyIncome(e.data), 0);
  const totalExpenses = filled.reduce((sum, e) => sum + getHouseholdMonthlyExpenses(e.data), 0);
  const husbandIncome = filled.reduce((sum, e) => sum + (e.data.thu_nhap || 0), 0);
  const wifeIncome = filled.reduce((sum, e) => sum + (e.data.vo_luong || 0), 0);
  const husbandExpenses = filled.reduce((sum, e) => sum
    + ['chi_rieng','bieu_bo_me','chi_tieu_khac'].reduce((monthSum, field) => monthSum + (e.data[field] || 0), 0), 0);
  const wifeExpenses = filled.reduce((sum, e) => sum + (e.data.vo_chi_tieu || 0) + (e.data.vo_tien_nha || 0), 0);
  const investAllocated = filled.reduce((s, e) => {
    return s + ['dt_crypto','dt_chung_khoan','dt_vang','dt_bac','bds_tong','tiet_kiem','vo_tiet_kiem'].reduce((ss, f) => ss + (e.data[f] || 0), 0);
  }, 0);
  const investmentTotals = filled.reduce((totals, e) => ({
    realEstate: totals.realEstate + (e.data.bds_tong || 0),
    preciousMetals: totals.preciousMetals + (e.data.dt_vang || 0) + (e.data.dt_bac || 0),
    crypto: totals.crypto + (e.data.dt_crypto || 0),
    stocks: totals.stocks + (e.data.dt_chung_khoan || 0),
  }), { realEstate: 0, preciousMetals: 0, crypto: 0, stocks: 0 });
  const investFy = Object.values(investmentTotals).reduce((sum, amount) => sum + amount, 0);
  const investRate = totalIncome > 0 ? (investAllocated / totalIncome * 100) : 0;
  const expenseRate = totalIncome > 0 ? (totalExpenses / totalIncome * 100) : 0;
  const formatShare = (amount, total) => total > 0 ? `${(amount / total * 100).toFixed(1)}%` : '—';

  const totalAssets = src ? ASSET_FIELDS.reduce((s, f) => s + getAssetVal(src, f), 0) : 0;
  const initialAssets = initial ? ASSET_FIELDS.reduce((s, f) => s + getAssetVal(initial, f), 0) : 0;
  const assetChange = totalAssets - initialAssets;
  const assetChangePct = initialAssets > 0 ? (assetChange / initialAssets * 100) : 0;

  const totalCapitalDisplay = src ? CAPITAL_TABLE_FIELDS.reduce((s, f) => s + (src[f] || 0), 0) : 0;
  const totalCapital = src ? CAPITAL_FIELDS.reduce((s, f) => s + (src[f] || 0), 0) : 0;
  const totalInvested = src ? INVEST_ASSET_FIELDS.reduce((s, f) => s + (src[f] || 0), 0) : 0;
  const netPnL = totalInvested - totalCapital;
  const netPnLPct = totalCapital > 0 ? (netPnL / totalCapital * 100) : 0;

  const cashPosition = src ? ((src.ts_tien_mat || 0) + (src.ts_du_phong || 0) + getAssetVal(src, 'ts_tk_khac')) : 0;

  // Hero card
  const heroChangeClass = assetChange > 0 ? 'up' : assetChange < 0 ? 'down' : 'flat';
  const heroChangeIcon = assetChange > 0 ? '\u2191' : assetChange < 0 ? '\u2193' : '\u2192';
  const heroChangeText = (initialAssets > 0 && filled.length > 0)
    ? `${heroChangeIcon} ${assetChange > 0 ? '+' : ''}${fmt(assetChange)} tr (${assetChangePct > 0 ? '+' : ''}${assetChangePct.toFixed(1)}%) so v\u1edbi \u0111\u1ea7u k\u1ef3`
    : '';

  const assetBreakdown = ASSET_FIELDS.map((f, i) => {
    const value = src ? getAssetVal(src, f) : 0;
    return { label: ASSET_LABELS[i], value, color: CHART_COLORS[i], pct: totalAssets > 0 ? (value / totalAssets * 100) : 0 };
  }).filter(a => a.value > 0);

  const investmentBreakdown = [
    { label: 'BĐS', amount: investmentTotals.realEstate },
    { label: 'Vàng bạc', amount: investmentTotals.preciousMetals },
    { label: 'Crypto', amount: investmentTotals.crypto },
    { label: 'CK', amount: investmentTotals.stocks },
  ].map((item, index) => ({ ...item, index }))
    .sort((a, b) => b.amount - a.amount || a.index - b.index)
    .map(({ label, amount }) => `${label} ${formatShare(amount, investFy)}`)
    .join(' · ');

  let html = '';

  html += `<div class="summary-hero">
    <div class="hero-main">
      <div class="hero-label">T\u1ed5ng T\u00e0i S\u1ea3n</div>
      <div class="hero-value">${fmtUnit(totalAssets)}</div>
      ${heroChangeText ? `<div class="hero-change ${heroChangeClass}">${heroChangeText}</div>` : ''}
    </div>
    <div class="hero-breakdown">`;
  assetBreakdown.forEach(a => {
    html += `<div class="hero-breakdown-item">
      <span class="hero-breakdown-dot" style="background:${a.color}"></span>
      <span class="hero-breakdown-label">${a.label}</span>
      <span class="hero-breakdown-value">${fmtUnit(a.value)}</span>
      <span class="hero-breakdown-pct">(${a.pct.toFixed(0)}%)</span>
    </div>`;
  });
  html += `</div></div>`;

  const cards = [
    { icon: '\uD83D\uDCB0', label: `Thu nh\u1eadp G\u0110 (${allTime ? 'to\u00e0n th\u1eddi gian' : 'n\u0103m'})`, value: fmtUnit(totalIncome), cls: '', sub: `Ch\u1ed3ng ${formatShare(husbandIncome, totalIncome)} \u00b7 V\u1ee3 ${formatShare(wifeIncome, totalIncome)}` },
    { icon: '\uD83D\uDED2', label: `Chi ti\u00eau G\u0110 (${allTime ? 'to\u00e0n th\u1eddi gian' : 'n\u0103m'})`, value: fmtUnit(totalExpenses), cls: '',
      sub: `Ch\u1ed3ng ${formatShare(husbandExpenses, totalExpenses)} \u00b7 V\u1ee3 ${formatShare(wifeExpenses, totalExpenses)} \u00b7 ${formatShare(totalExpenses, totalIncome)} thu nh\u1eadp` },
    { icon: '\uD83D\uDCC8', label: `\u0110\u1ea7u T\u01b0 (${allTime ? 'to\u00e0n th\u1eddi gian' : 'n\u0103m'})`, value: fmtUnit(investFy), cls: '',
      sub: investmentBreakdown },
    { icon: '\uD83C\uDFE6', label: 'Ti\u1ec1n m\u1eb7t & TK', value: fmtUnit(cashPosition), cls: '',
      sub: `${totalAssets > 0 ? (cashPosition / totalAssets * 100).toFixed(0) : 0}% t\u1ed5ng TS` },
    { icon: '\uD83D\uDCBC', label: 'T\u1ed5ng v\u1ed1n \u0111\u1ea7u t\u01b0', value: fmtUnit(totalCapitalDisplay), cls: '',
      sub: `Gi\u00e1 tr\u1ecb hi\u1ec7n t\u1ea1i: ${fmtUnit(totalInvested)}` },
    { icon: '\u2728', label: 'L\u00e3i/L\u1ed7 \u0111\u1ea7u t\u01b0', value: fmtUnit(netPnL), cls: netPnL >= 0 ? 'positive' : 'negative',
      sub: totalCapital > 0 ? ((netPnLPct > 0 ? '+' : '') + netPnLPct.toFixed(1) + '% t\u1ed5ng v\u1ed1n') : '', topBar: netPnL >= 0 ? 'gain' : 'loss' },
  ];

  html += `<div class="summary-cards">`;
  cards.forEach(c => {
    const cardClass = c.topBar ? `summary-card summary-card--pnl-${c.topBar}` : 'summary-card';
    html += `<div class="${cardClass}">
      <div class="label">${c.label}</div>
      <div class="value ${c.cls}">${c.value}</div>
      ${c.sub ? `<div class="card-sub">${c.sub}</div>` : ''}
    </div>`;
  });
  html += `</div>`;

  const insights = allTime ? [] : generateInsights(filled, initial, src, {
    totalAssets, initialAssets, totalCapital, totalInvested,
    cashPosition, investRate, expenseRate, netPnL, netPnLPct, totalIncome, totalExpenses
  });

  if (insights.length > 0) {
    html += `<div class="summary-insights">
      <h4>Nh\u1eadn x\u00e9t t\u00ecnh h\u00ecnh t\u00e0i ch\u00ednh</h4>
      <div class="insights-grid">`;
    insights.forEach(ins => {
      html += `<div class="insight-item insight--${ins.type}">
        <span class="insight-dot ${ins.type}"></span>
        <span>${ins.text}</span>
      </div>`;
    });
    html += `</div></div>`;
  }

  document.getElementById('summary-section').innerHTML = html;
}

function generateInsights(filled, initial, src, m) {
  const insights = [];
  if (!src) return insights;

  // === 1. T\u0102NG TR\u01af\u1edeNG T\u00c0I S\u1ea2N ===
  // Ti\u00eau ch\u00ed: T\u00e0i s\u1ea3n n\u00ean t\u0103ng \u0111\u1ec1u qua t\u1eebng th\u00e1ng. >5% so v\u1edbi \u0111\u1ea7u k\u1ef3 l\u00e0 t\u1ed1t.
  if (m.initialAssets > 0 && filled.length > 0) {
    const growth = ((m.totalAssets - m.initialAssets) / m.initialAssets * 100);
    const criterion = 'T\u0103ng tr\u01b0\u1edfng t\u00e0i s\u1ea3n (m\u1ee5c ti\u00eau: >5%/n\u0103m)';
    if (growth > 5)
      insights.push({ type: 'good', text: `${criterion}: +${growth.toFixed(1)}% \u2014 xu h\u01b0\u1edbng t\u00edch c\u1ef1c.` });
    else if (growth > 0)
      insights.push({ type: 'info', text: `${criterion}: +${growth.toFixed(1)}% \u2014 t\u0103ng nh\u1eb9, c\u1ea7n duy tr\u00ec.` });
    else if (growth < -5)
      insights.push({ type: 'bad', text: `${criterion}: ${growth.toFixed(1)}% \u2014 gi\u1ea3m m\u1ea1nh, c\u1ea7n r\u00e0 so\u00e1t chi ti\u00eau v\u00e0 \u0111\u1ea7u t\u01b0.` });
    else if (growth < 0)
      insights.push({ type: 'warn', text: `${criterion}: ${growth.toFixed(1)}% \u2014 gi\u1ea3m nh\u1eb9, theo d\u00f5i th\u00eam.` });
  }

  // === 2. T\u1ef6 L\u1ec6 CHI TI\u00caU ===
  // Ti\u00eau ch\u00ed: Chi ti\u00eau n\u00ean <55% thu nh\u1eadp. D\u01b0\u1edbi 40% l\u00e0 r\u1ea5t t\u1ed1t.
  if (filled.length > 0 && m.totalIncome > 0) {
    const criterion = 'T\u1ef7 l\u1ec7 chi ti\u00eau (m\u1ee5c ti\u00eau: <55% thu nh\u1eadp)';
    if (m.expenseRate <= 40)
      insights.push({ type: 'good', text: `${criterion}: ${m.expenseRate.toFixed(0)}% \u2014 r\u1ea5t t\u1ed1t, ki\u1ec3m so\u00e1t t\u1ed1t chi ti\u00eau.` });
    else if (m.expenseRate <= 55)
      insights.push({ type: 'info', text: `${criterion}: ${m.expenseRate.toFixed(0)}% \u2014 ch\u1ea5p nh\u1eadn \u0111\u01b0\u1ee3c.` });
    else if (m.expenseRate <= 70)
      insights.push({ type: 'warn', text: `${criterion}: ${m.expenseRate.toFixed(0)}% \u2014 h\u01a1i cao, n\u00ean c\u1eaft gi\u1ea3m.` });
    else
      insights.push({ type: 'bad', text: `${criterion}: ${m.expenseRate.toFixed(0)}% \u2014 qu\u00e1 cao, c\u1ea7n c\u1eaft gi\u1ea3m ngay.` });
  }

  // === 3. T\u1ef6 L\u1ec6 \u0110\u1ea6U T\u01af & TI\u1ebeT KI\u1ec6M ===
  // Ti\u00eau ch\u00ed: N\u00ean \u0111\u1ea7u t\u01b0 & ti\u1ebft ki\u1ec7m \u226540% thu nh\u1eadp. Tr\u00ean 60% l\u00e0 xu\u1ea5t s\u1eafc.
  if (filled.length > 0 && m.totalIncome > 0) {
    const criterion = 'T\u1ef7 l\u1ec7 \u0110T & TK (m\u1ee5c ti\u00eau: \u226540% thu nh\u1eadp)';
    if (m.investRate >= 60)
      insights.push({ type: 'good', text: `${criterion}: ${m.investRate.toFixed(0)}% \u2014 xu\u1ea5t s\u1eafc, duy tr\u00ec \u0111\u1ec1u \u0111\u1eb7n.` });
    else if (m.investRate >= 40)
      insights.push({ type: 'good', text: `${criterion}: ${m.investRate.toFixed(0)}% \u2014 t\u1ed1t, \u0111\u1ea1t m\u1ee5c ti\u00eau.` });
    else if (m.investRate >= 20)
      insights.push({ type: 'warn', text: `${criterion}: ${m.investRate.toFixed(0)}% \u2014 ch\u01b0a \u0111\u1ea1t, n\u00ean t\u0103ng th\u00eam.` });
    else
      insights.push({ type: 'bad', text: `${criterion}: ${m.investRate.toFixed(0)}% \u2014 qu\u00e1 th\u1ea5p, c\u1ea7n \u01b0u ti\u00ean \u0111\u1ea7u t\u01b0.` });
  }

  // === 4. HI\u1ec6U SU\u1ea4T \u0110\u1ea6U T\u01af ===
  // Ti\u00eau ch\u00ed: L\u00e3i \u0111\u1ea7u t\u01b0 d\u01b0\u01a1ng l\u00e0 t\u1ed1t. >10% l\u00e0 xu\u1ea5t s\u1eafc. L\u1ed7 >10% c\u1ea7n xem l\u1ea1i.
  if (m.totalCapital > 0) {
    const criterion = 'Hi\u1ec7u su\u1ea5t \u0111\u1ea7u t\u01b0 (m\u1ee5c ti\u00eau: l\u00e3i d\u01b0\u01a1ng)';
    if (m.netPnLPct > 10)
      insights.push({ type: 'good', text: `${criterion}: +${m.netPnLPct.toFixed(1)}% (${fmtUnit(m.netPnL)}) \u2014 hi\u1ec7u su\u1ea5t xu\u1ea5t s\u1eafc.` });
    else if (m.netPnLPct > 0)
      insights.push({ type: 'info', text: `${criterion}: +${m.netPnLPct.toFixed(1)}% (${fmtUnit(m.netPnL)}) \u2014 l\u00e3i nh\u1eb9, t\u1ea1m \u1ed5n.` });
    else if (m.netPnLPct > -10)
      insights.push({ type: 'warn', text: `${criterion}: ${m.netPnLPct.toFixed(1)}% (${fmtUnit(m.netPnL)}) \u2014 l\u1ed7 nh\u1eb9, theo d\u00f5i th\u00eam.` });
    else
      insights.push({ type: 'bad', text: `${criterion}: ${m.netPnLPct.toFixed(1)}% (${fmtUnit(m.netPnL)}) \u2014 l\u1ed7 n\u1eb7ng, c\u1ea7n \u0111\u00e1nh gi\u00e1 l\u1ea1i chi\u1ebfn l\u01b0\u1ee3c.` });

    const perfs = INVEST_DISPLAY_LABELS.map((label, i) => {
      const val = src[INVEST_DISPLAY_FIELDS[i]] || 0;
      const cap = src[CAPITAL_DISPLAY_FIELDS[i]] || 0;
      return { label, pnlPct: cap > 0 ? ((val - cap) / cap * 100) : null, cap };
    }).filter(p => p.cap > 0 && p.pnlPct !== null);

    if (perfs.length > 1) {
      const best = perfs.reduce((a, b) => (b.pnlPct > a.pnlPct) ? b : a);
      const worst = perfs.reduce((a, b) => (b.pnlPct < a.pnlPct) ? b : a);
      if (best.pnlPct > 0)
        insights.push({ type: 'good', text: `T\u1ed1t nh\u1ea5t: ${best.label} +${best.pnlPct.toFixed(1)}%.` });
      if (worst.pnlPct < -3)
        insights.push({ type: 'warn', text: `Y\u1ebfu nh\u1ea5t: ${worst.label} ${worst.pnlPct.toFixed(1)}%.` });
    }
  }

  // === 5. QU\u1ef8 D\u1ef0 PH\u00d2NG ===
  // Chỉ dùng ts_du_phong (Dự phòng gửi KH), không gồm tiền mặt / TK khác. Mục tiêu 180 tr ≈ 6 tháng chi tiêu GĐ.
  if (filled.length > 0 && src) {
    const duPhong = src.ts_du_phong || 0;
    const avgExpense = filled.reduce((s, e) => {
      return s + ['chi_rieng', 'bieu_bo_me', 'chi_tieu_khac'].reduce((ss, f) => ss + (e.data[f] || 0), 0)
        + (e.data.vo_chi_tieu || 0) + (e.data.vo_tien_nha || 0);
    }, 0) / filled.length;

    if (avgExpense > 0) {
      const monthsCovered = duPhong / avgExpense;
      const pctOfTarget = DU_PHONG_TARGET > 0 ? (duPhong / DU_PHONG_TARGET * 100) : 0;
      const criterion = `Qu\u1ef9 d\u1ef1 ph\u00f2ng (m\u1ee5c ti\u00eau: ${fmtUnit(DU_PHONG_TARGET)}, \u22656 th\u00e1ng chi ti\u00eau)`;
      const detail = `${fmtUnit(duPhong)} (${pctOfTarget.toFixed(0)}% m\u1ee5c ti\u00eau)`;
      if (monthsCovered >= 6)
        insights.push({ type: 'good', text: `${criterion}: ${detail}, ~${monthsCovered.toFixed(0)} th\u00e1ng \u2014 an to\u00e0n.` });
      else if (monthsCovered >= 3)
        insights.push({ type: 'info', text: `${criterion}: ${detail}, ~${monthsCovered.toFixed(0)} th\u00e1ng \u2014 ch\u1ea5p nh\u1eadn \u0111\u01b0\u1ee3c, n\u00ean t\u0103ng th\u00eam.` });
      else if (monthsCovered >= 1)
        insights.push({ type: 'warn', text: `${criterion}: ${detail}, ~${monthsCovered.toFixed(1)} th\u00e1ng \u2014 th\u1ea5p, \u01b0u ti\u00ean b\u1ed5 sung d\u1ef1 ph\u00f2ng.` });
      else
        insights.push({ type: 'bad', text: `${criterion}: ${detail}, ch\u01b0a \u0111\u1ee7 1 th\u00e1ng chi ti\u00eau \u2014 c\u1ea7n t\u0103ng g\u1ea5p.` });
    }
  }

  // === 6. \u0110A D\u1ea0NG H\u00d3A DANH M\u1ee4C ===
  // Ti\u00eau ch\u00ed: Kh\u00f4ng lo\u1ea1i t\u00e0i s\u1ea3n n\u00e0o n\u00ean chi\u1ebfm >60% t\u1ed5ng t\u00e0i s\u1ea3n.
  if (m.totalAssets > 0) {
    const maxVal = ASSET_FIELDS.reduce((max, f) => Math.max(max, getAssetVal(src, f)), 0);
    const maxIdx = ASSET_FIELDS.findIndex(f => getAssetVal(src, f) === maxVal);
    const maxPct = (maxVal / m.totalAssets) * 100;
    const criterion = '\u0110a d\u1ea1ng h\u00f3a (kh\u00f4ng lo\u1ea1i n\u00e0o >60%)';
    if (maxPct > 60)
      insights.push({ type: 'warn', text: `${criterion}: ${ASSET_LABELS[maxIdx]} chi\u1ebfm ${maxPct.toFixed(0)}% \u2014 t\u1eadp trung cao, c\u1ea7n ph\u00e2n b\u1ed5 l\u1ea1i.` });
    else
      insights.push({ type: 'good', text: `${criterion}: \u0111\u1ea1t \u2014 danh m\u1ee5c ph\u00e2n b\u1ed5 h\u1ee3p l\u00fd.` });
  }

  return insights;
}

function renderBdsRoadmap(filled) {
  const totalBdsPaid = filled.reduce((s, e) => s + (e.data.bds_tong || 0), 0);

  let html = '';
  BDS_SCHEDULE.forEach(step => {
    const cls = step.status === 'done' ? 'done' : step.status === 'current' ? 'current' : '';
    const amt = step.amount ? fmtUnit(step.amount) : '—';
    html += `<div class="bds-step ${cls}">
      <div class="step-label">${step.label}</div>
      <div class="step-amount">${amt}</div>
      <div class="step-note">${step.note}</div>
    </div>`;
  });
  document.getElementById('bds-timeline').innerHTML = html;

  document.getElementById('bds-summary').innerHTML =
    `<strong>Tổng đã vào BĐS (năm nay):</strong> ${fmtUnit(totalBdsPaid)} · ` +
    `<strong>Ân hạn gốc + lãi:</strong> 24 tháng sau giải ngân · ` +
    `<strong>Mục tiêu dự phòng:</strong> ${fmtUnit(DU_PHONG_TARGET)}`;
}

function renderBdsTab() {
  const p = BDS_PROJECT;
  const today = new Date();
  today.setHours(0,0,0,0);

  const data = getData();
  const initial = data.initial || {};

  let latestVdtBds = initial.vdt_bds || 0;
  const keys = Object.keys(data).filter(k => /^\d{4}-\d{2}$/.test(k)).sort();
  if (keys.length > 0) {
    const latest = data[keys[keys.length - 1]];
    if (latest && latest.vdt_bds != null) latestVdtBds = latest.vdt_bds;
  }
  const paidTuCo = latestVdtBds;

  function daysDiff(dateStr) {
    if (!dateStr) return null;
    const d = new Date(dateStr + 'T00:00:00');
    return Math.ceil((d - today) / 86400000);
  }

  let paidNH = 0;
  BDS_SCHEDULE.forEach(s => {
    if (s.nguon === 'nh' && s.date) {
      const days = daysDiff(s.date);
      if (days !== null && days <= 0) paidNH += s.amount;
    }
  });

  const totalPaid = paidTuCo + paidNH;
  const remaining = p.tongGiaTri - totalPaid;
  const paidTuCoPct = p.tongGiaTri > 0 ? (paidTuCo / p.tongGiaTri * 100) : 0;
  const paidNHPct = p.tongGiaTri > 0 ? (paidNH / p.tongGiaTri * 100) : 0;

  let nextDot = null;
  const rows = BDS_SCHEDULE.map(s => {
    const days = daysDiff(s.date);
    let status, countdown;
    if (days !== null && days < 0) {
      status = 'done'; countdown = 'Đã qua';
    } else if (days === 0) {
      status = 'sap'; countdown = 'Hôm nay';
    } else if (days !== null && days <= 30) {
      status = 'sap'; countdown = `Còn ${days} ngày`;
    } else if (days !== null) {
      status = 'chua'; countdown = `Còn ${days} ngày`;
    } else {
      status = 'chua'; countdown = 'Chưa XĐ';
    }
    const isNext = !nextDot && status !== 'done';
    if (isNext) nextDot = s;
    return { ...s, days, status, countdown, isNext };
  });

  let html = '';
  html += `<div class="bds-header">
    <h1><span class="bds-dot"></span>${p.title}</h1>
    <div class="bds-header-sub">Đã thanh toán ${fmt(totalPaid)} / ${fmt(p.tongGiaTri)} tr (${(totalPaid / p.tongGiaTri * 100).toFixed(1)}%)</div>
  </div>`;

  html += `<div class="bds-info-card"><dl class="bds-info-grid">
    <div><dt>Dự án</dt><dd>${p.duAn}</dd></div>
    <div><dt>Căn hộ</dt><dd>${p.canHo}</dd></div>
    <div><dt>Diện tích</dt><dd>${p.dienTich}</dd></div>
    <div><dt>Đơn giá</dt><dd>${p.donGia}</dd></div>
    <div><dt>Tổng giá trị</dt><dd class="big">${fmtUnit(p.tongGiaTri)}</dd></div>
    <div><dt>Chiết khấu</dt><dd><span class="ck">-${fmtUnit(p.chietKhau)} (${p.chietKhauPct}%)</span></dd></div>
  </dl></div>`;

  html += `<div class="bds-progress-section">
    <div class="bds-progress-header">
      <span>Đã thanh toán: <strong>${fmtUnit(totalPaid)}</strong> (${(totalPaid / p.tongGiaTri * 100).toFixed(1)}%)</span>
      <span>Còn lại: <strong>${fmtUnit(Math.max(remaining, 0))}</strong></span>
    </div>
    <div class="bds-progress-bar">
      <div class="seg-tu-co" style="width:${Math.min(paidTuCoPct, 100)}%"></div>
      <div class="seg-nh" style="width:${Math.min(paidNHPct, 100 - Math.min(paidTuCoPct, 100))}%"></div>
    </div>
    <div class="bds-progress-legend">
      <span class="leg-tc">Tự có: ${fmtUnit(paidTuCo)} / ${fmtUnit(p.tongTuCo)}</span>
      <span class="leg-nh">NH giải ngân: ${fmtUnit(paidNH)} / ${fmtUnit(p.tongNH)}</span>
      <span class="leg-chua">Chưa TT: ${fmtUnit(Math.max(remaining, 0))}</span>
    </div>
  </div>`;

  html += `<div class="bds-schedule"><table>
    <thead><tr><th>Đợt</th><th>Hạn TT</th><th>Countdown</th><th>Tỷ lệ</th><th style="text-align:right">Số tiền</th><th>Nguồn</th><th>Trạng thái</th></tr></thead><tbody>`;

  rows.forEach(r => {
    const dateStr = r.date ? new Date(r.date + 'T00:00:00').toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }) : 'Chưa XĐ';
    const cdClass = r.countdown === 'Hôm nay' ? 'countdown-today' : (r.status === 'sap' ? 'countdown-soon' : 'countdown-normal');
    const nguonBadge = r.nguon === 'tc'
      ? '<span class="badge-nguon badge-tc">Tự có</span>'
      : '<span class="badge-nguon badge-nh">NH</span>';
    const statusHtml = r.status === 'done'
      ? '<span class="badge-status status-done"><span class="status-dot"></span>Đã đóng</span>'
      : r.status === 'sap'
      ? '<span class="badge-status status-sap"><span class="status-dot"></span>Sắp đến</span>'
      : '<span class="badge-status status-chua"><span class="status-dot"></span>Chưa đến</span>';
    const rowCls = r.status === 'done' ? ' class="row-done"' : (r.isNext ? ' class="row-next"' : '');

    html += `<tr${rowCls}>
      <td><strong>${r.label}</strong><span class="dot-label">${r.sub}</span></td>
      <td>${dateStr}</td>
      <td><span class="${cdClass}">${r.countdown}</span></td>
      <td>${r.pct != null ? r.pct + '%' : '—'}</td>
      <td style="text-align:right;font-weight:600">${fmtUnit(r.amount)}</td>
      <td>${nguonBadge}</td>
      <td>${statusHtml}</td>
    </tr>`;
  });

  html += `<tr class="row-total">
    <td colspan="3"><strong>TỔNG GIÁ TRỊ HỢP ĐỒNG</strong></td>
    <td>—</td>
    <td style="text-align:right"><strong>${fmtUnit(p.tongGiaTri)}</strong></td>
    <td colspan="2"></td>
  </tr></tbody></table></div>`;

  const nextLabel = nextDot ? `${nextDot.label} · ${nextDot.date ? new Date(nextDot.date + 'T00:00:00').toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }) : 'Chưa XĐ'}` : '—';
  const nextAmount = nextDot ? nextDot.amount : 0;

  html += `<div class="bds-summary-cards">
    <div class="bds-summary-card sc-tc">
      <div class="sc-label">Đã thanh toán (Tự có)</div>
      <div class="sc-value">${fmtUnit(paidTuCo)}</div>
      <div class="sc-sub">/ ${fmtUnit(p.tongTuCo)} tổng tự có</div>
    </div>
    <div class="bds-summary-card sc-nh">
      <div class="sc-label">Đã giải ngân (NH)</div>
      <div class="sc-value">${fmtUnit(paidNH)}</div>
      <div class="sc-sub">/ ${fmtUnit(p.tongNH)} tổng vay</div>
    </div>
    <div class="bds-summary-card sc-next">
      <div class="sc-label">Đợt tiếp theo</div>
      <div class="sc-value">${fmtUnit(nextAmount)}</div>
      <div class="sc-sub">${nextLabel}</div>
    </div>
    <div class="bds-summary-card sc-total">
      <div class="sc-label">Đã vào BĐS (tổng)</div>
      <div class="sc-value">${fmtUnit(paidTuCo)}</div>
      <div class="sc-sub">Từ Vốn ĐT BĐS (Opening + Thu Chi)</div>
    </div>
  </div>`;

  html += `<div class="bds-footer-info">
    <strong>Bàn giao dự kiến:</strong> ${p.banGiao} &nbsp;&middot;&nbsp;
    <strong>Bảo hành:</strong> ${p.baoHanh} &nbsp;&middot;&nbsp;
    <strong>Phí QL:</strong> ${p.phiQL}<br>
    <strong>NH bảo lãnh:</strong> ${p.nhBaoLanh} &nbsp;&middot;&nbsp;
    <strong>Phạt chậm TT:</strong> ${p.phatCham}
  </div>`;

  document.getElementById('bds-tab-content').innerHTML = html;
}

function renderStackedChart(entries, initial, year, allTime = false) {
  const ctx = document.getElementById('chart-stacked').getContext('2d');
  if (chartStacked) chartStacked.destroy();

  const labels = [];
  const points = [];

  if (allTime || year === START_YEAR) {
    labels.push(allTime ? `Đầu kỳ T${START_MONTH}/${START_YEAR}` : 'Đầu FY');
    points.push(initial || null);
  }
  entries.forEach(e => {
    labels.push(getDashboardMonthLabel(e, allTime));
    points.push(e.data || null);
  });

  if (!points.some(p => p !== null)) return;

  const datasets = ASSET_CHART_ORDER.map(index => ({
    label: ASSET_LABELS[index],
    data: points.map(d => d ? getAssetVal(d, ASSET_FIELDS[index]) : 0),
    backgroundColor: CHART_COLORS[index],
    borderRadius: 3,
  }));

  chartStacked = new Chart(ctx, {
    type: 'bar',
    data: { labels, datasets },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, padding: 12, font: { size: 11, family: 'Inter' } } },
        tooltip: {
          filter: c => c.parsed.y !== 0,
          callbacks: { label: c => c.dataset.label + ': ' + fmtUnit(c.parsed.y) }
        }
      },
      scales: {
        x: { stacked: true, grid: { display: false }, ticks: { font: { size: 11, family: 'Inter' } } },
        y: {
          stacked: true, grid: { color: '#e2e8f0' },
          ticks: {
            font: { size: 11, family: 'Inter' },
            callback: v => v >= 1000 ? (v/1000).toFixed(1)+' tỷ' : v + ' tr'
          }
        }
      }
    }
  });
}

function renderDonutChart(filled, initial, year, allTime = false) {
  const ctx = document.getElementById('chart-donut').getContext('2d');
  if (chartDonut) chartDonut.destroy();

  const src = filled.length ? filled[filled.length - 1].data : ((allTime || year === START_YEAR) && initial ? initial : null);
  if (!src) return;

  const values = ASSET_CHART_ORDER.map(index => getAssetVal(src, ASSET_FIELDS[index]));
  const labels = ASSET_CHART_ORDER.map(index => ASSET_LABELS[index]);
  const colors = ASSET_CHART_ORDER.map(index => CHART_COLORS[index]);
  const total = values.reduce((a, b) => a + b, 0);
  if (total === 0) return;

  chartDonut = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{ data: values, backgroundColor: colors, borderWidth: 2, borderColor: '#fff' }]
    },
    options: {
      responsive: true, maintainAspectRatio: false, cutout: '55%',
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, padding: 10, font: { size: 11, family: 'Inter' } } },
        tooltip: { callbacks: { label: c => { const pct = ((c.parsed / total) * 100).toFixed(1); return c.label + ': ' + fmtUnit(c.parsed) + ' (' + pct + '%)'; } } }
      }
    },
    plugins: [pctLabelPlugin]
  });
}

function renderCryptoDonut(filled, initial, year, allTime = false) {
  const ctx = document.getElementById('chart-crypto-donut').getContext('2d');
  if (chartCryptoDonut) chartCryptoDonut.destroy();

  const src = filled.length ? filled[filled.length - 1].data : ((allTime || year === START_YEAR) && initial ? initial : null);
  if (!src) return;

  const labels = ['BTC', 'ETH', 'USDT', 'Others'];
  const values = [
    (src.sub_crypto_ledger_btc || 0) + (src.sub_crypto_binance_btc || 0),
    (src.sub_crypto_ledger_eth || 0) + (src.sub_crypto_binance_eth || 0),
    src.sub_crypto_binance_usdt || 0,
    src.sub_crypto_binance_others || 0,
  ];
  const total = values.reduce((a, b) => a + b, 0);
  if (total === 0) return;

  const colors = ['#f7931a', '#627eea', '#26a17b', '#8b5cf6'];
  chartCryptoDonut = new Chart(ctx, {
    type: 'doughnut',
    data: { labels, datasets: [{ data: values, backgroundColor: colors, borderWidth: 2, borderColor: '#fff' }] },
    options: {
      responsive: true, maintainAspectRatio: false, cutout: '55%',
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, padding: 10, font: { size: 11, family: 'Inter' } } },
        tooltip: { callbacks: { label: c => { const pct = ((c.parsed / total) * 100).toFixed(1); return c.label + ': ' + fmtUnit(c.parsed) + ' (' + pct + '%)'; } } }
      }
    },
    plugins: [pctLabelPlugin]
  });
}

function renderStockDonut(filled, initial, year, allTime = false) {
  const ctx = document.getElementById('chart-stock-donut').getContext('2d');
  if (chartStockDonut) chartStockDonut.destroy();

  const src = filled.length ? filled[filled.length - 1].data : ((allTime || year === START_YEAR) && initial ? initial : null);
  if (!src) return;

  const labels = ['VN100 / ETF', 'Chứng chỉ quỹ', 'Cổ Phiếu', 'Tiền mặt (CK)'];
  const values = [
    src.sub_ck_vn100 || 0,
    src.sub_ck_ccq || 0,
    src.sub_ck_others || 0,
    src.sub_ck_tienmat || 0,
  ];
  const total = values.reduce((a, b) => a + b, 0);
  if (total === 0) return;

  const colors = ['#1a365d', '#0d9488', '#eab308', '#6b7280'];
  chartStockDonut = new Chart(ctx, {
    type: 'doughnut',
    data: { labels, datasets: [{ data: values, backgroundColor: colors, borderWidth: 2, borderColor: '#fff' }] },
    options: {
      responsive: true, maintainAspectRatio: false, cutout: '55%',
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, padding: 10, font: { size: 11, family: 'Inter' } } },
        tooltip: { callbacks: { label: c => { const pct = ((c.parsed / total) * 100).toFixed(1); return c.label + ': ' + fmtUnit(c.parsed) + ' (' + pct + '%)'; } } }
      }
    },
    plugins: [pctLabelPlugin]
  });
}

function renderPerfChart(entries, initial, year, allTime = false) {
  const ctx = document.getElementById('chart-perf').getContext('2d');
  if (chartPerf) chartPerf.destroy();

  const labels = [];
  const points = [];

  if (allTime || year === START_YEAR) {
    labels.push(allTime ? `Đầu kỳ T${START_MONTH}/${START_YEAR}` : 'Đầu FY');
    points.push(initial || null);
  }
  entries.forEach(e => {
    labels.push(getDashboardMonthLabel(e, allTime));
    points.push(e.data || null);
  });

  if (!points.some(p => p !== null)) return;

  const performanceColorIndexes = [3, 4, 5, 6, 7];
  const perfColors = performanceColorIndexes.map(index => CHART_COLORS[index]);
  const perfColorsLight = performanceColorIndexes.map(index => CHART_COLORS_LIGHT[index]);
  const datasets = INVEST_DISPLAY_LABELS.map((label, i) => {
    const af = INVEST_DISPLAY_FIELDS[i];
    const cf = CAPITAL_DISPLAY_FIELDS[i];
    return {
      label,
      data: points.map(d => {
        if (!d) return null;
        const val = d[af] || 0;
        const cap = d[cf] || 0;
        return cap === 0 ? null : ((val - cap) / cap) * 100;
      }),
      borderColor: perfColors[i],
      backgroundColor: perfColorsLight[i],
      borderWidth: 1.5, borderDash: [4, 3], fill: false, tension: 0.3,
      pointRadius: 2, pointHoverRadius: 5, pointHitRadius: 10, spanGaps: true,
    };
  });

  datasets.push({
    label: 'Tổng danh mục',
    data: points.map(d => {
      if (!d) return null;
      const tv = INVEST_DISPLAY_FIELDS.reduce((s, f) => s + (d[f] || 0), 0);
      const tc = CAPITAL_DISPLAY_FIELDS.reduce((s, f) => s + (d[f] || 0), 0);
      return tc === 0 ? null : ((tv - tc) / tc) * 100;
    }),
    borderColor: '#0f172a',
    backgroundColor: 'rgba(15,23,42,0.08)',
    borderWidth: 3, fill: true, tension: 0.3,
    pointRadius: 5, pointHoverRadius: 8, pointHitRadius: 10, spanGaps: true,
  });

  chartPerf = new Chart(ctx, {
    type: 'line',
    data: { labels, datasets },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, padding: 12, font: { size: 11, family: 'Inter' } } },
        tooltip: { callbacks: { label: c => {
          if (c.parsed.y == null) return c.dataset.label + ': —';
          const d = points[c.dataIndex];
          if (!d) return c.dataset.label + ': —';
          const dsIdx = c.datasetIndex;
          const investmentFields = dsIdx < INVEST_DISPLAY_FIELDS.length
            ? [INVEST_DISPLAY_FIELDS[dsIdx]]
            : INVEST_DISPLAY_FIELDS;
          const capitalFields = dsIdx < CAPITAL_DISPLAY_FIELDS.length
            ? [CAPITAL_DISPLAY_FIELDS[dsIdx]]
            : CAPITAL_DISPLAY_FIELDS;
          const value = investmentFields.reduce((sum, field) => sum + (d[field] || 0), 0);
          const capital = capitalFields.reduce((sum, field) => sum + (d[field] || 0), 0);
          const pnl = value - capital;
          const pnlAmount = `${pnl > 0 ? '+' : ''}${fmtUnit(pnl)}`;
          const pnlPct = `${c.parsed.y > 0 ? '+' : ''}${c.parsed.y.toFixed(1)}%`;
          return [
            c.dataset.label,
            `Vốn đầu tư: ${fmtUnit(capital)}`,
            `Giá trị hiện tại: ${fmtUnit(value)}`,
            `Lãi/lỗ: ${pnlAmount} (${pnlPct})`
          ];
        } } }
      },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 11, family: 'Inter' } } },
        y: { grid: { color: '#e2e8f0' }, ticks: { font: { size: 11, family: 'Inter' }, callback: v => v + '%' } }
      }
    }
  });
}

function renderThuChiFamilyChart(entries, allTime = false) {
  const ctx = document.getElementById('chart-thuchi-family').getContext('2d');
  if (chartThuChiFamily) chartThuChiFamily.destroy();

  const labels = entries.map(e => getDashboardMonthLabel(e, allTime));
  const thuNhap = entries.map(e => e.data ? getHouseholdMonthlyIncome(e.data) : null);
  const chiTieu = entries.map(e => e.data ? getHouseholdMonthlyExpenses(e.data) : null);
  const conLai = entries.map((e, i) => e.data ? thuNhap[i] - chiTieu[i] : null);

  if (!thuNhap.some(v => v !== null) && !chiTieu.some(v => v !== null)) return;

  chartThuChiFamily = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        { label: 'Thu nhập', data: thuNhap, backgroundColor: '#16a34a', borderRadius: 4 },
        { label: 'Chi tiêu', data: chiTieu, backgroundColor: '#dc2626', borderRadius: 4 },
        {
          type: 'line',
          label: 'Còn lại sau chi tiêu',
          data: conLai,
          borderColor: '#2563eb',
          pointBackgroundColor: conLai.map(value => value != null && value < 0 ? '#dc2626' : '#2563eb'),
          pointBorderColor: conLai.map(value => value != null && value < 0 ? '#dc2626' : '#2563eb'),
          pointRadius: 4,
          pointHoverRadius: 6,
          pointHitRadius: 10,
          borderWidth: 2,
          tension: 0.25,
          fill: false,
        }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, padding: 12, font: { size: 11, family: 'Inter' } } },
        tooltip: { callbacks: { label: c => c.dataset.label + ': ' + (c.parsed.y != null ? c.parsed.y.toFixed(1) + ' tr' : '—') } }
      },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 11, family: 'Inter' } } },
        y: { beginAtZero: true, grid: { color: '#e2e8f0' }, ticks: { font: { size: 11, family: 'Inter' }, callback: v => v + ' tr' } }
      }
    }
  });
}

function renderEmergencyFundChart(entries, allTime = false) {
  const ctx = document.getElementById('chart-emergency-fund').getContext('2d');
  if (chartEmergencyFund) chartEmergencyFund.destroy();

  const recentExpenses = [];
  const averageExpenseByMonth = new Map();
  getAllEntries().forEach(entry => {
    if (!entry.data) return;
    recentExpenses.push(getHouseholdMonthlyExpenses(entry.data));
    if (recentExpenses.length > 6) recentExpenses.shift();
    const average = recentExpenses.reduce((sum, expense) => sum + expense, 0) / recentExpenses.length;
    averageExpenseByMonth.set(makeKey(entry.month, entry.calYear), average);
  });

  const labels = entries.map(e => getDashboardMonthLabel(e, allTime));
  const metrics = entries.map(entry => {
    if (!entry.data) return null;
    const averageExpense = averageExpenseByMonth.get(makeKey(entry.month, entry.calYear)) || 0;
    if (averageExpense <= 0) return null;
    const reserve = entry.data.ts_du_phong || 0;
    return { reserve, averageExpense, monthsCovered: reserve / averageExpense };
  });
  if (!metrics.some(metric => metric !== null)) return;

  chartEmergencyFund = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Quỹ dự phòng',
          data: metrics.map(metric => metric ? metric.monthsCovered : null),
          borderColor: '#0d9488',
          backgroundColor: 'rgba(13,148,136,0.12)',
          pointBackgroundColor: '#0d9488',
          borderWidth: 2,
          pointRadius: 3,
          pointHoverRadius: 6,
          pointHitRadius: 10,
          tension: 0.25,
          fill: true,
          spanGaps: false,
        },
        {
          label: `Mục tiêu ${EMERGENCY_FUND_TARGET_MONTHS} tháng`,
          data: entries.map(() => EMERGENCY_FUND_TARGET_MONTHS),
          borderColor: '#d97706',
          borderDash: [6, 4],
          borderWidth: 2,
          pointRadius: 0,
          fill: false,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, padding: 12, font: { size: 11, family: 'Inter' } } },
        tooltip: { callbacks: { label: c => {
          const metric = metrics[c.dataIndex];
          if (c.datasetIndex !== 0) return `Mục tiêu: ${EMERGENCY_FUND_TARGET_MONTHS} tháng`;
          if (!metric) return 'Chưa đủ dữ liệu chi tiêu';
          return [
            `Mức dự phòng: ${metric.monthsCovered.toFixed(1)} tháng`,
            `Số dư quỹ: ${fmtUnit(metric.reserve)}`,
            `Chi tiêu bình quân: ${fmtUnit(metric.averageExpense)}/tháng`
          ];
        } } }
      },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 11, family: 'Inter' } } },
        y: {
          beginAtZero: true,
          grid: { color: '#e2e8f0' },
          ticks: { font: { size: 11, family: 'Inter' }, callback: value => value + ' tháng' }
        }
      }
    }
  });
}

function renderAssetMixChart(entries, initial, year, allTime = false) {
  const ctx = document.getElementById('chart-assets-mix').getContext('2d');
  if (chartAssetMix) chartAssetMix.destroy();

  const labels = [];
  const points = [];
  if (allTime || year === START_YEAR) {
    labels.push(allTime ? `Đầu kỳ T${START_MONTH}/${START_YEAR}` : 'Đầu FY');
    points.push(initial || null);
  }
  entries.forEach(entry => {
    labels.push(getDashboardMonthLabel(entry, allTime));
    points.push(entry.data);
  });

  const totals = points.map(point => point
    ? ASSET_FIELDS.reduce((sum, field) => sum + getAssetVal(point, field), 0)
    : 0);
  if (!totals.some(total => total > 0)) return;

  const datasets = ASSET_MIX_GROUPS.map(group => ({
    label: group.label,
    data: points.map((point, index) => {
      if (!point || totals[index] <= 0) return null;
      const value = group.fields.reduce((sum, field) => sum + getAssetVal(point, field), 0);
      return value / totals[index] * 100;
    }),
    borderColor: group.color,
    backgroundColor: group.color,
    borderWidth: 1,
    pointRadius: 0,
    pointHoverRadius: 4,
    fill: true,
    stack: 'assetMix',
    tension: 0.2,
    spanGaps: false,
  }));

  chartAssetMix = new Chart(ctx, {
    type: 'line',
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, padding: 12, font: { size: 11, family: 'Inter' } } },
        tooltip: { callbacks: { label: c => c.parsed.y == null ? `${c.dataset.label}: —` : `${c.dataset.label}: ${c.parsed.y.toFixed(1)}%` } }
      },
      scales: {
        x: { stacked: true, grid: { display: false }, ticks: { font: { size: 11, family: 'Inter' } } },
        y: {
          stacked: true,
          min: 0,
          max: 100,
          grid: { color: '#e2e8f0' },
          ticks: { font: { size: 11, family: 'Inter' }, callback: value => value + '%' }
        }
      }
    }
  });
}

// ===== TABLE RENDERERS =====
function renderThuChiChongTable(entries, allTime = false) {
  const expenseFields = ['chi_rieng','bieu_bo_me','chi_tieu_khac'];
  const investFields = ['dt_crypto','dt_chung_khoan','dt_vang','dt_bac','bds_tong','tiet_kiem'];
  let html = '<table class="data-table"><thead><tr><th>Hạng mục</th>';
  entries.forEach(e => { html += `<th>${getDashboardMonthLabel(e, allTime)}</th>`; });
  html += '<th>Tổng</th><th>TB/tháng</th></tr></thead><tbody>';

  const numFilled = entries.filter(e => e.data).length;

  function row(label, field, rowClass) {
    let rowTotal = 0;
    html += `<tr${rowClass ? ' class="' + rowClass + '"' : ''}><td>${label}</td>`;
    entries.forEach(e => {
      const v = e.data ? (e.data[field] || 0) : null;
      if (v !== null) { rowTotal += v; html += `<td>${fmt(v)}</td>`; } else html += '<td>—</td>';
    });
    html += `<td><strong>${fmt(rowTotal)}</strong></td><td>${numFilled ? fmt(rowTotal / numFilled) : '—'}</td></tr>`;
  }
  function rowSum(label, fields, rowClass) {
    let rowTotal = 0;
    const monthVals = entries.map(e => {
      if (!e.data) return null;
      const s = fields.reduce((a, f) => a + (e.data[f] || 0), 0);
      rowTotal += s;
      return s;
    });
    html += `<tr${rowClass ? ' class="' + rowClass + '"' : ''}><td>${label}</td>`;
    monthVals.forEach(v => { html += v !== null ? `<td>${fmt(v)}</td>` : '<td>—</td>'; });
    html += `<td><strong>${fmt(rowTotal)}</strong></td><td>${numFilled ? fmt(rowTotal / numFilled) : '—'}</td></tr>`;
  }
  function rowRatioFromSums(label, sumFields, denomField, rowClass) {
    html += `<tr${rowClass ? ' class="' + rowClass + '"' : ''}><td>${label}</td>`;
    let sumNum = 0, sumDenom = 0;
    entries.forEach(e => {
      if (!e.data) { html += '<td>—</td>'; return; }
      const num = sumFields.reduce((a, f) => a + (e.data[f] || 0), 0);
      const denom = e.data[denomField] || 0;
      sumNum += num; sumDenom += denom;
      const pct = denom > 0 ? (num / denom * 100) : 0;
      html += `<td>${denom > 0 ? pct.toFixed(0) + '%' : '—'}</td>`;
    });
    const totalPct = sumDenom > 0 ? (sumNum / sumDenom * 100) : 0;
    html += `<td><strong>${sumDenom > 0 ? totalPct.toFixed(0) + '%' : '—'}</strong></td><td>—</td></tr>`;
  }
  function rowChenhLech(label, field) {
    let rowTotal = 0;
    html += `<tr class="row-chenh-lech"><td>${label}</td>`;
    entries.forEach(e => {
      const v = e.data ? (e.data[field] || 0) : null;
      if (v !== null) {
        rowTotal += v;
        const color = v > 0 ? '#16a34a' : v < 0 ? '#dc2626' : '';
        html += `<td${color ? ' style="font-weight:600;color:' + color + '"' : ''}>${fmt(v)}</td>`;
      } else html += '<td>—</td>';
    });
    const totalColor = rowTotal > 0 ? '#16a34a' : rowTotal < 0 ? '#dc2626' : '';
    const avg = numFilled ? rowTotal / numFilled : null;
    const avgColor = avg !== null && avg !== 0 ? (avg > 0 ? '#16a34a' : '#dc2626') : '';
    html += `<td><strong${totalColor ? ' style="color:' + totalColor + '"' : ''}>${fmt(rowTotal)}</strong></td><td${avgColor ? ' style="font-weight:600;color:' + avgColor + '"' : ''}>${numFilled ? fmt(avg) : '—'}</td></tr>`;
  }

  const fieldLabelMap = {};
  OVERVIEW_FIELDS.forEach((f, i) => { fieldLabelMap[f] = OVERVIEW_LABELS[i]; });
  fieldLabelMap['bds_tong'] = 'Vào tiền BĐS';

  row('THU NHẬP', 'thu_nhap', 'row-income');
  row('ĐƯA VỢ', 'chi_gia_dinh', 'row-dua-vo');
  rowSum('TỔNG CHI TIÊU', expenseFields, 'row-expense-total');
  expenseFields.forEach(f => row(fieldLabelMap[f] || f, f, 'row-expense-detail'));
  rowSum('TỔNG ĐT & TK', investFields, 'row-invest-total');
  investFields.forEach(f => row(fieldLabelMap[f] || f, f, 'row-invest-detail'));
  rowChenhLech('CHÊNH LỆCH', 'chenh_lech');
  rowRatioFromSums('Tỷ lệ chi tiêu (%)', expenseFields, 'thu_nhap', 'row-ratio');
  rowRatioFromSums('Tỷ lệ ĐT & TK (%)', investFields, 'thu_nhap', 'row-ratio');

  html += '</tbody></table>';
  document.getElementById('table-thuchi-chong').innerHTML = html;
}

function renderThuChiVoTable(entries, allTime = false) {
  const numFilled = entries.filter(e => e.data).length;
  const incomeFields = ['vo_luong', 'chi_gia_dinh'];
  const savingsFields = ['vo_tiet_kiem', 'vo_tk_nhom_1', 'vo_tk_nhom_2'];

  let html = '<table class="data-table"><thead><tr><th>Hạng mục</th>';
  entries.forEach(e => { html += `<th>${getDashboardMonthLabel(e, allTime)}</th>`; });
  html += '<th>Tổng</th><th>TB/tháng</th></tr></thead><tbody>';

  function voRow(label, getVal, rowClass) {
    let rowTotal = 0;
    html += `<tr class="${rowClass}"><td>${label}</td>`;
    entries.forEach(e => {
      const v = e.data ? getVal(e.data) : null;
      if (v !== null) { rowTotal += v; html += `<td>${fmt(v)}</td>`; } else html += '<td>—</td>';
    });
    html += `<td><strong>${fmt(rowTotal)}</strong></td><td>${numFilled ? fmt(rowTotal / numFilled) : '—'}</td></tr>`;
  }

  function voRowSum(label, fields, rowClass) {
    let rowTotal = 0;
    html += `<tr class="${rowClass}"><td>${label}</td>`;
    entries.forEach(e => {
      if (!e.data) { html += '<td>—</td>'; return; }
      const v = fields.reduce((s, f) => s + (e.data[f] || 0), 0);
      rowTotal += v;
      html += `<td>${fmt(v)}</td>`;
    });
    html += `<td><strong>${fmt(rowTotal)}</strong></td><td>${numFilled ? fmt(rowTotal / numFilled) : '—'}</td></tr>`;
  }

  voRowSum('TỔNG THU NHẬP', incomeFields, 'row-income');
  voRow('Thu nhập vợ', d => d.vo_luong || 0, 'row-income-detail');
  voRow('Chồng CK (đưa vợ)', d => d.chi_gia_dinh || 0, 'row-income-detail');

  voRowSum('TỔNG CHI TIÊU', ['vo_chi_tieu', 'vo_tien_nha'], 'row-expense-total');
  voRow('Chi tiêu', d => d.vo_chi_tieu || 0, 'row-expense-detail');
  voRow('Tiền nhà', d => d.vo_tien_nha || 0, 'row-expense-detail');

  voRowSum('TIẾT KIỆM', savingsFields, 'row-invest-total');
  voRow('TK gửi kỳ hạn', d => d.vo_tiet_kiem || 0, 'row-invest-detail');
  voRow('TK Nhóm — Phường 1', d => d.vo_tk_nhom_1 || 0, 'row-invest-detail');
  voRow('TK Nhóm — Phường 2', d => d.vo_tk_nhom_2 || 0, 'row-invest-detail');

  let rowTotal = 0;
  html += '<tr class="row-chenh-lech"><td>CHÊNH LỆCH</td>';
  entries.forEach(e => {
    const v = e.data ? (e.data.vo_chenh_lech || 0) : null;
    if (v !== null) {
      rowTotal += v;
      const color = v > 0 ? '#16a34a' : v < 0 ? '#dc2626' : '';
      html += `<td${color ? ' style="font-weight:600;color:' + color + '"' : ''}>${fmt(v)}</td>`;
    } else html += '<td>—</td>';
  });
  const totalColor = rowTotal > 0 ? '#16a34a' : rowTotal < 0 ? '#dc2626' : '';
  const avg = numFilled ? rowTotal / numFilled : null;
  const avgColor = avg !== null && avg !== 0 ? (avg > 0 ? '#16a34a' : '#dc2626') : '';
  html += `<td><strong${totalColor ? ' style="color:' + totalColor + '"' : ''}>${fmt(rowTotal)}</strong></td><td${avgColor ? ' style="font-weight:600;color:' + avgColor + '"' : ''}>${numFilled ? fmt(avg) : '—'}</td></tr>`;

  html += '</tbody></table>';
  document.getElementById('table-thuchi-vo').innerHTML = html;
}

function renderAssetTable(entries, initial, year, allTime = false) {
  const showInit = (allTime || year === START_YEAR) && initial;
  const initialLabel = allTime ? `Đầu kỳ T${START_MONTH}/${START_YEAR}` : 'Đầu FY';

  let html = '<table class="data-table teal-header"><thead><tr><th>Hạng mục</th>';
  if (showInit) html += `<th>${initialLabel}</th>`;
  entries.forEach(e => { html += `<th>${getDashboardMonthLabel(e, allTime)}</th>`; });
  html += '</tr></thead><tbody>';

  const CASH_FIELDS = ['ts_tien_mat','ts_du_phong','ts_tk_khac'];
  const INVEST_DT_FIELDS = ['ts_crypto','ts_chung_khoan','ts_vang','ts_bac','ts_bds'];

  function assetGroupHeader(label, fields, rowClass) {
    html += `<tr class="${rowClass}"><td>${label}</td>`;
    if (showInit) html += `<td><strong>${fmt(fields.reduce((s, f) => s + getAssetVal(initial, f), 0))}</strong></td>`;
    entries.forEach(e => {
      html += e.data ? `<td><strong>${fmt(fields.reduce((s, f) => s + getAssetVal(e.data, f), 0))}</strong></td>` : '<td>—</td>';
    });
    html += '</tr>';
  }

  function assetDetailRow(field, detailClass) {
    const fi = ASSET_FIELDS.indexOf(field);
    html += `<tr class="${detailClass}"><td>${ASSET_LABELS[fi]}</td>`;
    if (showInit) html += `<td>${fmt(getAssetVal(initial, field))}</td>`;
    entries.forEach(e => {
      html += e.data ? `<td>${fmt(getAssetVal(e.data, field))}</td>` : '<td>—</td>';
    });
    html += '</tr>';
  }

  function assetNamedDetailRow(field, label, detailClass) {
    html += `<tr class="${detailClass}"><td>${label}</td>`;
    if (showInit) html += `<td>${fmt(getAssetVal(initial, field))}</td>`;
    entries.forEach(e => {
      html += e.data ? `<td>${fmt(getAssetVal(e.data, field))}</td>` : '<td>—</td>';
    });
    html += '</tr>';
  }

  assetGroupHeader('Tiền mặt & TK', CASH_FIELDS, 'row-asset-cash');
  assetDetailRow('ts_tien_mat', 'row-asset-cash-detail');
  assetDetailRow('ts_du_phong', 'row-asset-cash-detail');
  assetNamedDetailRow('ts_tk_khac', 'Tiền TK Khác', 'row-asset-cash-detail');
  assetNamedDetailRow('ts_tien_gui', 'TK Gửi KH Khác', 'row-asset-cash-detail row-asset-cash-subdetail');
  assetNamedDetailRow('ts_phuong_1', 'TK Phường 1', 'row-asset-cash-detail row-asset-cash-subdetail');
  assetNamedDetailRow('ts_phuong_2', 'TK Phường 2', 'row-asset-cash-detail row-asset-cash-subdetail');

  assetGroupHeader('Tổng Tài Sản ĐT', INVEST_DT_FIELDS, 'row-asset-invest');
  INVEST_DT_FIELDS.forEach(f => assetDetailRow(f, 'row-asset-invest-detail'));

  html += '</tbody><tfoot><tr><td>Tổng cộng</td>';
  if (showInit) html += `<td>${fmt(ASSET_FIELDS.reduce((s, f) => s + getAssetVal(initial, f), 0))}</td>`;
  entries.forEach(e => {
    html += e.data ? `<td>${fmt(ASSET_FIELDS.reduce((s, f) => s + getAssetVal(e.data, f), 0))}</td>` : '<td>—</td>';
  });
  html += '</tr></tfoot></table>';
  document.getElementById('table-assets').innerHTML = html;
}

function renderCapitalTable(entries, initial, year, allTime = false) {
  const showInit = (allTime || year === START_YEAR) && initial;
  const initialLabel = allTime ? `Đầu kỳ T${START_MONTH}/${START_YEAR}` : 'Đầu FY';
  const filled = entries.filter(e => e.data);
  const lastData = filled.length ? filled[filled.length - 1].data : (showInit ? initial : null);

  let html = '<table class="data-table golden-header"><thead><tr><th>Hạng mục</th>';
  if (showInit) html += `<th>${initialLabel}</th>`;
  entries.forEach(e => { html += `<th>${getDashboardMonthLabel(e, allTime)}</th>`; });
  html += '<th>Tổng</th></tr></thead><tbody>';

  CAPITAL_TABLE_FIELDS.forEach((f, fi) => {
    html += `<tr><td>${CAPITAL_TABLE_LABELS[fi]}</td>`;
    if (showInit) html += `<td>${fmt(initial[f])}</td>`;
    entries.forEach(e => {
      html += e.data ? `<td>${fmt(e.data[f])}</td>` : '<td>—</td>';
    });
    html += lastData ? `<td><strong>${fmt(lastData[f])}</strong></td>` : '<td>—</td>';
    html += '</tr>';
  });

  html += '</tbody><tfoot><tr><td>Tổng cộng</td>';
  if (showInit) html += `<td>${fmt(CAPITAL_TABLE_FIELDS.reduce((s, f) => s + (initial[f] || 0), 0))}</td>`;
  entries.forEach(e => {
    html += e.data ? `<td>${fmt(CAPITAL_TABLE_FIELDS.reduce((s, f) => s + (e.data[f] || 0), 0))}</td>` : '<td>—</td>';
  });
  html += lastData ? `<td><strong>${fmt(CAPITAL_TABLE_FIELDS.reduce((s, f) => s + (lastData[f] || 0), 0))}</strong></td>` : '<td>—</td>';
  html += '</tr></tfoot></table>';
  document.getElementById('table-capital').innerHTML = html;
}

function renderPerformanceTable(entries, initial, year, allTime = false) {
  const showInit = (allTime || year === START_YEAR) && initial;
  const initialLabel = allTime ? `Đầu kỳ T${START_MONTH}/${START_YEAR}` : 'Đầu FY';

  let html = '<table class="data-table"><thead><tr><th>Khoản ĐT</th>';
  if (showInit) html += `<th>${initialLabel}</th>`;
  entries.forEach(e => { html += `<th>${getDashboardMonthLabel(e, allTime)}</th>`; });
  html += '<th>Tổng L/L</th></tr></thead><tbody>';

  INVEST_DISPLAY_LABELS.forEach((label, li) => {
    const af = INVEST_DISPLAY_FIELDS[li];
    const cf = CAPITAL_DISPLAY_FIELDS[li];
    html += `<tr><td>${label}</td>`;

    if (showInit) {
      const iv = initial[af] || 0;
      const ic = initial[cf] || 0;
      if (ic === 0) html += '<td>—</td>';
      else {
        const p = ((iv - ic) / ic) * 100;
        html += `<td class="${p >= 0 ? 'perf-positive' : 'perf-negative'}">${fmtPct(p)}</td>`;
      }
    }

    let lastVal = 0, lastCap = 0;
    entries.forEach(e => {
      if (e.data) {
        const val = e.data[af] || 0;
        const cap = e.data[cf] || 0;
        lastVal = val; lastCap = cap;
        if (cap === 0) html += '<td>—</td>';
        else {
          const p = ((val - cap) / cap) * 100;
          html += `<td class="${p >= 0 ? 'perf-positive' : 'perf-negative'}">${fmtPct(p)}</td>`;
        }
      } else {
        html += '<td>—</td>';
      }
    });

    const pnl = lastVal - lastCap;
    if (lastCap > 0) {
      html += `<td class="${pnl >= 0 ? 'perf-positive' : 'perf-negative'}"><strong>${fmtUnit(pnl)}</strong></td>`;
    } else html += '<td>—</td>';
    html += '</tr>';
  });

  html += '</tbody><tfoot><tr><td>Tổng danh mục</td>';

  if (showInit) {
    const itv = INVEST_DISPLAY_FIELDS.reduce((s, f) => s + (initial[f] || 0), 0);
    const itc = CAPITAL_DISPLAY_FIELDS.reduce((s, f) => s + (initial[f] || 0), 0);
    if (itc === 0) html += '<td>—</td>';
    else {
      const p = ((itv - itc) / itc) * 100;
      html += `<td class="${p >= 0 ? 'perf-positive' : 'perf-negative'}"><strong>${fmtPct(p)}</strong></td>`;
    }
  }

  let lastTv = 0, lastTc = 0;
  entries.forEach(e => {
    if (e.data) {
      const tv = INVEST_DISPLAY_FIELDS.reduce((s, f) => s + (e.data[f] || 0), 0);
      const tc = CAPITAL_DISPLAY_FIELDS.reduce((s, f) => s + (e.data[f] || 0), 0);
      lastTv = tv; lastTc = tc;
      if (tc === 0) html += '<td>—</td>';
      else {
        const p = ((tv - tc) / tc) * 100;
        html += `<td class="${p >= 0 ? 'perf-positive' : 'perf-negative'}"><strong>${fmtPct(p)}</strong></td>`;
      }
    } else {
      html += '<td>—</td>';
    }
  });

  const totalPnl = lastTv - lastTc;
  if (lastTc > 0) {
    html += `<td class="${totalPnl >= 0 ? 'perf-positive' : 'perf-negative'}"><strong>${fmtUnit(totalPnl)}</strong></td>`;
  } else html += '<td>—</td>';

  html += '</tr></tfoot></table>';
  document.getElementById('table-performance').innerHTML = html;
}

// ===== EVENT LISTENERS =====
document.querySelectorAll('.nav-tab').forEach(tab => {
  tab.addEventListener('click', () => switchView(tab.dataset.view));
});

document.getElementById('sel-month').addEventListener('change', () => {
  sessionStorage.setItem(TAB_SESSION_KEYS.input + '_month', document.getElementById('sel-month').value);
  sessionStorage.setItem(TAB_SESSION_KEYS.input + '_year', document.getElementById('sel-year').value);
  loadFormForMonth();
});
document.getElementById('sel-year').addEventListener('change', () => {
  const y = parseInt(document.getElementById('sel-year').value);
  if (y < START_YEAR) document.getElementById('sel-year').value = START_YEAR;
  sessionStorage.setItem(TAB_SESSION_KEYS.input + '_year', document.getElementById('sel-year').value);
  sessionStorage.setItem(TAB_SESSION_KEYS.input + '_month', document.getElementById('sel-month').value);
  updateMonthOptions();
  updateFiscalRangeLabel();
  loadFormForMonth();
});

INPUT_FIELDS.forEach(f => {
  document.getElementById(f).addEventListener('input', updateFormCalcs);
});

BDS_SOURCE_FIELDS.forEach(f => {
  document.getElementById(f).addEventListener('input', updateFormCalcs);
});

['vo_luong', 'vo_chi_tieu', 'vo_tiet_kiem', 'vo_tk_nhom_1', 'vo_tk_nhom_2'].forEach(f => {
  document.getElementById(f).addEventListener('input', updateFormCalcs);
});
document.getElementById('vo_tien_nha').addEventListener('input', updateFormCalcs);

document.querySelectorAll('#finance-form input[data-sum]').forEach(inp => {
  inp.addEventListener('input', () => {
    recalcMonthlySum(inp.dataset.sum);
    if (inp.dataset.wallet) recalcMonthlyCryptoCoinTotals(inp.dataset.wallet);
    if (inp.dataset.sum === 'ts_vang') recalcVangDt();
  });
});

document.getElementById('finance-form').addEventListener('submit', e => {
  e.preventDefault();
  saveMonthData();
});
document.getElementById('btn-save-draft').addEventListener('click', () => saveMonthDraft());

document.getElementById('btn-update').addEventListener('click', () => setFormMode('edit'));
document.getElementById('btn-save-update').addEventListener('click', () => saveMonthData());
document.getElementById('btn-cancel-edit').addEventListener('click', () => {
  const m = parseInt(document.getElementById('sel-month').value);
  const y = getSelectedCalendarYear();
  clearMonthDraft(makeKey(m, y));
  loadFormForMonth();
});
document.getElementById('btn-delete').addEventListener('click', deleteMonth);

document.getElementById('snapshot-form').addEventListener('submit', e => {
  e.preventDefault();
  saveSnapshot();
});
document.getElementById('btn-snap-edit').addEventListener('click', () => {
  if (!isFirstMonth(getSnapMonth(), getSnapYear())) return;
  setSnapshotFormMode('edit');
  document.getElementById('snap-mode').textContent = 'Đang sửa';
  document.getElementById('snap-mode').className = 'mode-badge mode-edit';
});

document.querySelectorAll('#snapshot-form input[data-sum]').forEach(inp => {
  inp.addEventListener('input', () => {
    recalcSnapshotSum(inp.dataset.sum);
    if (inp.dataset.wallet) recalcCryptoCoinTotals(inp.dataset.wallet);
    if (inp.dataset.sum === 'init_ts_vang') recalcSnapshotVangDt();
  });
});
['init_ts_tien_gui', 'init_ts_phuong_1', 'init_ts_phuong_2'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('input', () => {
    updateTkKhacTotalLabel(
      parseFloat(document.getElementById('init_ts_tien_gui').value) || 0,
      parseFloat(document.getElementById('init_ts_phuong').value) || 0,
      true
    );
  });
});

document.getElementById('dash-year').addEventListener('change', renderDashboard);

document.getElementById('snap-month').addEventListener('change', () => {
  sessionStorage.setItem(TAB_SESSION_KEYS.snap + '_month', document.getElementById('snap-month').value);
  sessionStorage.setItem(TAB_SESSION_KEYS.snap + '_year', document.getElementById('snap-year').value);
  loadSnapshotForm();
});
document.getElementById('snap-year').addEventListener('change', () => {
  const y = parseInt(document.getElementById('snap-year').value);
  if (y < START_YEAR) document.getElementById('snap-year').value = START_YEAR;
  sessionStorage.setItem(TAB_SESSION_KEYS.snap + '_year', document.getElementById('snap-year').value);
  sessionStorage.setItem(TAB_SESSION_KEYS.snap + '_month', document.getElementById('snap-month').value);
  updateSnapMonthOptions();
  loadSnapshotForm();
});

document.getElementById('btn-export').addEventListener('click', exportData);
document.getElementById('btn-import').addEventListener('click', importData);
document.getElementById('import-input').addEventListener('change', handleImportFile);

// ===== MIGRATE OLD DATA =====
migrateFromV3();
const storedData = getData();
if (migrateVoHousingExpenseFields(storedData)) setDataLocal(storedData);
migrateBdsFields();
migrateMetalFields();
migratePhuongSplit();
migratePhuongBalance();
recascadeAllMonthlyAutoFields();

// ===== TAB SELECTION: current month on load/refresh; keep user selection when switching tabs =====
function clearTabSessionSelection() {
  sessionStorage.removeItem(TAB_SESSION_KEYS.input + '_month');
  sessionStorage.removeItem(TAB_SESSION_KEYS.input + '_year');
  sessionStorage.removeItem(TAB_SESSION_KEYS.snap + '_month');
  sessionStorage.removeItem(TAB_SESSION_KEYS.snap + '_year');
}
function applyInputSelection() {
  const savedM = sessionStorage.getItem(TAB_SESSION_KEYS.input + '_month');
  const savedY = sessionStorage.getItem(TAB_SESSION_KEYS.input + '_year');
  if (savedM && savedY) {
    document.getElementById('sel-year').value = savedY;
    updateMonthOptions();
    const sel = document.getElementById('sel-month');
    if (FISCAL_MONTHS.includes(parseInt(savedM))) sel.value = savedM;
  }
}
function applySnapSelection() {
  const savedM = sessionStorage.getItem(TAB_SESSION_KEYS.snap + '_month');
  const savedY = sessionStorage.getItem(TAB_SESSION_KEYS.snap + '_year');
  if (savedM && savedY) {
    document.getElementById('snap-year').value = savedY;
    updateSnapMonthOptions();
    const sel = document.getElementById('snap-month');
    if (FISCAL_MONTHS.includes(parseInt(savedM))) sel.value = savedM;
  }
}

// ===== INIT =====
clearTabSessionSelection();
initMonthSelector();
initSnapMonthSelector();
loadFormForMonth();
