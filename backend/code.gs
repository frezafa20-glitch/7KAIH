/**
 * ============================================================================
 * BACKEND GOOGLE APPS SCRIPT - JURNAL 7 KEBIASAAN ANAK INDONESIA HEBAT (SD)
 * ============================================================================
 * Cara Penggunaan Singkat:
 * 1. Buat Google Spreadsheet baru.
 * 2. Buka menu Extensions (Ekstensi) -> Apps Script.
 * 3. Hapus isi default, lalu salin seluruh kode file ini ke Code.gs & Simpan.
 * 4. Pilih fungsi `setupDatabase` di toolbar atas lalu klik RUN (Jalankan).
 *    - Beri izin akses Google Sheets & Google Drive saat diminta.
 *    - Sheet database & akun Admin default (`admin` / `admin2026`) dibuat otomatis.
 * 5. Klik Deploy -> New deployment -> pilih tipe "Web app":
 *    - Execute as: Me (Saya)
 *    - Who has access: Anyone (Siapa saja)
 * 6. Salin URL Web App (berakhiran `/exec`), tempel ke `GAS_URL` di file
 *    `public/config.js` pada repo GitHub Anda, ubah `IS_PREVIEW: false`, lalu push!
 */

const SHEETS = {
  SETTINGS: 'Settings',
  USERS: 'Users',
  KELAS: 'Kelas',
  JURNAL: 'Jurnal',
  APRESIASI: 'Apresiasi',
  LOG: 'Log',
};

const HEADERS = {
  Settings: ['key', 'value'],
  Users: ['user_id', 'username', 'password_hash', 'nama_lengkap', 'nip', 'role', 'kelas_id', 'avatar', 'status_aktif', 'created_at'],
  Kelas: ['kelas_id', 'nama_kelas', 'tingkat', 'wali_kelas_id', 'tahun_ajaran'],
  Jurnal: [
    'jurnal_id',
    'tanggal',
    'user_id',
    'kelas_id',
    'tahun_ajaran',
    'detail_json',
    'jml_selesai',
    'poin_harian',
    'foto_belajar_url',
    'foto_file_id',
    'checked_by_parent',
    'parent_note',
    'checked_by_parent_at',
    'updated_at',
  ],
  Apresiasi: ['apresiasi_id', 'tanggal', 'siswa_id', 'guru_id', 'guru_nama', 'stiker', 'catatan', 'bonus_poin', 'created_at'],
  Log: ['timestamp', 'user_id', 'aksi', 'keterangan'],
};

const HABIT_KEYS = [
  'bangun_pagi',
  'beribadah',
  'berolahraga',
  'makan_sehat',
  'gemar_belajar',
  'bermasyarakat',
  'tidur_cepat',
];

const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 jam

/* -------------------------------------------------------------------------- */
/*  1. SETUP DATABASE OTOMATIS                                                */
/* -------------------------------------------------------------------------- */
function setupDatabase() {
  const ss = getSS_();

  Object.keys(HEADERS).forEach(function (name) {
    let sh = ss.getSheetByName(name);
    if (!sh) {
      sh = ss.insertSheet(name);
    }
    const headers = HEADERS[name];
    if (sh.getLastRow() === 0) {
      sh.getRange(1, 1, 1, headers.length).setValues([headers]);
      sh.getRange(1, 1, 1, headers.length)
        .setFontWeight('bold')
        .setBackground('#0EA5E9')
        .setFontColor('#FFFFFF');
      sh.setFrozenRows(1);
    }
  });

  // Buat Folder Root Foto Gemar Belajar di Google Drive
  let driveFolderId = getSettingValue_('drive_folder_id');
  if (!driveFolderId) {
    const folder = DriveApp.createFolder('Foto Jurnal 7KAIH');
    driveFolderId = folder.getId();
  }

  // Isi Settings default jika belum ada
  const defaultSettings = {
    nama_sekolah: 'SD Negeri Harapan Nusantara',
    npsn: '',
    alamat_sekolah: '',
    nama_kepsek: '',
    nip_kepsek: '',
    tahun_ajaran: '2026/2027',
    semester: 'Ganjil',
    max_backdate_days: '2',
    stars_per_habit: '2',
    logo_url: '',
    drive_folder_id: driveFolderId,
  };

  Object.keys(defaultSettings).forEach(function (key) {
    if (getSettingValue_(key) === null) {
      upsertSetting_(key, defaultSettings[key]);
    }
  });

  // Buat akun Admin default jika belum ada
  const users = getRows_(SHEETS.USERS);
  const hasAdmin = users.some(function (u) {
    return String(u.username).toLowerCase() === 'admin';
  });
  if (!hasAdmin) {
    appendRow_(SHEETS.USERS, {
      user_id: 'USR-ADMIN',
      username: 'admin',
      password_hash: hashPassword_('admin2026'),
      nama_lengkap: 'Administrator Sekolah',
      nip: '',
      role: 'admin',
      kelas_id: '',
      avatar: 'owl',
      status_aktif: true,
      created_at: new Date().toISOString(),
    });
  }

  logAction_('SYSTEM', 'SETUP_DATABASE', 'Database Jurnal 7KAIH siap digunakan.');
  return 'Setup berhasil! Akun admin default: admin / admin2026';
}

/* -------------------------------------------------------------------------- */
/*  2. ENTRY POINT HTTP (GET & POST ANTI-CORS)                                */
/* -------------------------------------------------------------------------- */
function doGet() {
  return jsonResponse_({
    ok: true,
    service: 'API Jurnal 7 Kebiasaan Anak Indonesia Hebat',
    timestamp: new Date().toISOString(),
  });
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const body = JSON.parse(raw);
    const action = String(body.action || '');
    const token = String(body.token || '');
    const payload = body.payload || {};

    const result = routeAction_(action, token, payload);
    return jsonResponse_({ ok: true, data: result });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      message: err && err.message ? err.message : String(err),
    });
  }
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

/* -------------------------------------------------------------------------- */
/*  3. ROUTER AKSI                                                            */
/* -------------------------------------------------------------------------- */
function routeAction_(action, token, payload) {
  if (action === 'getPublicSettings') {
    return { settings: getPublicSettings_() };
  }
  if (action === 'login') {
    return handleLogin_(payload);
  }
  if (action === 'logout') {
    if (token) CacheService.getScriptCache().remove('SESS_' + token);
    return { loggedOut: true };
  }

  // Semua aksi lain wajib login
  const activeUser = requireSession_(token);

  switch (action) {
    case 'getBootstrap':
      return handleBootstrap_(activeUser);
    case 'saveJournal':
      return withLock_(function () {
        return handleSaveJournal_(activeUser, payload);
      });
    case 'updateProfile':
      return withLock_(function () {
        return handleUpdateProfile_(activeUser, payload);
      });
    case 'saveApresiasi':
      requireRole_(activeUser, ['guru', 'admin']);
      return withLock_(function () {
        return handleSaveApresiasi_(activeUser, payload);
      });
    case 'saveSettings':
      requireRole_(activeUser, ['admin']);
      return withLock_(function () {
        return handleSaveSettings_(activeUser, payload);
      });
    case 'saveKelas':
      requireRole_(activeUser, ['admin']);
      return withLock_(function () {
        return handleSaveKelas_(activeUser, payload);
      });
    case 'deleteKelas':
      requireRole_(activeUser, ['admin']);
      return withLock_(function () {
        return handleDeleteKelas_(activeUser, payload);
      });
    case 'saveUser':
      requireRole_(activeUser, ['admin']);
      return withLock_(function () {
        return handleSaveUser_(activeUser, payload);
      });
    case 'deleteUser':
      requireRole_(activeUser, ['admin']);
      return withLock_(function () {
        return handleDeleteUser_(activeUser, payload);
      });
    case 'importStudents':
      requireRole_(activeUser, ['admin']);
      return withLock_(function () {
        return handleImportStudents_(activeUser, payload);
      });
    default:
      throw new Error('Aksi tidak dikenali: ' + action);
  }
}

/* -------------------------------------------------------------------------- */
/*  4. HANDLER UTAMA                                                          */
/* -------------------------------------------------------------------------- */
function handleLogin_(payload) {
  const username = String(payload.username || '').trim().toLowerCase();
  const password = String(payload.password || '').trim();
  if (!username || !password) {
    throw new Error('Username/NISN dan PIN/Password wajib diisi.');
  }

  const users = getRows_(SHEETS.USERS);
  const found = users.find(function (u) {
    return (
      String(u.username).trim().toLowerCase() === username &&
      String(u.status_aktif) !== 'false'
    );
  });

  if (!found || String(found.password_hash) !== hashPassword_(password)) {
    throw new Error('Username/NISN atau PIN/Password salah.');
  }

  const token = Utilities.getUuid().replace(/-/g, '') + Date.now().toString(36);
  CacheService.getScriptCache().put('SESS_' + token, String(found.user_id), SESSION_TTL_SECONDS);

  const kelasList = getRows_(SHEETS.KELAS);
  return {
    token: token,
    user: sanitizeUser_(found, kelasList),
    settings: getPublicSettings_(),
  };
}

function handleBootstrap_(activeUser) {
  const settings = getPublicSettings_();
  const allUsers = getRows_(SHEETS.USERS);
  const allKelas = getRows_(SHEETS.KELAS);
  const allJournals = getRows_(SHEETS.JURNAL).map(parseJournalRow_);
  const allApresiasi = getRows_(SHEETS.APRESIASI);

  const safeUser = sanitizeUser_(activeUser, allKelas);
  const kelasWithMeta = allKelas.map(function (k) {
    const wali = allUsers.find(function (u) {
      return u.user_id === k.wali_kelas_id;
    });
    const jmlSiswa = allUsers.filter(function (u) {
      return u.role === 'siswa' && u.kelas_id === k.kelas_id && String(u.status_aktif) !== 'false';
    }).length;
    return {
      kelas_id: k.kelas_id,
      nama_kelas: k.nama_kelas,
      tingkat: Number(k.tingkat || 1),
      wali_kelas_id: k.wali_kelas_id,
      tahun_ajaran: k.tahun_ajaran,
      wali_nama: wali ? wali.nama_lengkap : '-',
      jumlah_siswa: jmlSiswa,
    };
  });

  const out = {
    user: safeUser,
    settings: settings,
    kelas: kelasWithMeta,
  };

  if (safeUser.role === 'siswa') {
    out.journals = allJournals
      .filter(function (j) {
        return j.user_id === safeUser.user_id;
      })
      .sort(sortByDateDesc_);
    out.apresiasi = allApresiasi
      .filter(function (a) {
        return a.siswa_id === safeUser.user_id;
      })
      .sort(sortByCreatedDesc_);
    const kls = kelasWithMeta.find(function (k) {
      return k.kelas_id === safeUser.kelas_id;
    });
    out.waliKelas = kls ? kls.wali_nama : 'Wali Kelas';
  } else if (safeUser.role === 'guru') {
    const kelasIds = allKelas
      .filter(function (k) {
        return k.wali_kelas_id === safeUser.user_id || k.kelas_id === safeUser.kelas_id;
      })
      .map(function (k) {
        return k.kelas_id;
      });
    const students = allUsers
      .filter(function (u) {
        return (
          u.role === 'siswa' &&
          kelasIds.indexOf(u.kelas_id) >= 0 &&
          String(u.status_aktif) !== 'false'
        );
      })
      .map(function (u) {
        return sanitizeUser_(u, allKelas);
      });
    const studentIdSet = {};
    students.forEach(function (s) {
      studentIdSet[s.user_id] = true;
    });
    out.students = students;
    out.journals = allJournals
      .filter(function (j) {
        return studentIdSet[j.user_id];
      })
      .sort(sortByDateDesc_);
    out.apresiasi = allApresiasi
      .filter(function (a) {
        return studentIdSet[a.siswa_id];
      })
      .sort(sortByCreatedDesc_);
  } else if (safeUser.role === 'admin') {
    out.users = allUsers.map(function (u) {
      return sanitizeUser_(u, allKelas);
    });
    out.students = out.users.filter(function (u) {
      return u.role === 'siswa';
    });
    out.journals = allJournals.sort(sortByDateDesc_);
    out.apresiasi = allApresiasi.sort(sortByCreatedDesc_);
  }

  return out;
}

function handleSaveJournal_(activeUser, payload) {
  requireRole_(activeUser, ['siswa']);
  const settings = getPublicSettings_();
  const maxBack = Number(settings.max_backdate_days || 2);
  const starsPerHabit = Number(settings.stars_per_habit || 2);

  const todayISO = getTodayISO_();
  const tanggal = String(payload.tanggal || todayISO).trim();
  const minDateISO = addDaysISO_(todayISO, -maxBack);

  if (!/^\d{4}-\d{2}-\d{2}$/.test(tanggal) || tanggal < minDateISO || tanggal > todayISO) {
    throw new Error('Tanggal jurnal hanya diperbolehkan hari ini hingga ' + maxBack + ' hari yang lalu.');
  }

  const detail = payload.detail || {};
  let completedCount = 0;
  HABIT_KEYS.forEach(function (key) {
    if (detail[key] && detail[key].done) completedCount += 1;
  });
  const poinHarian = completedCount * starsPerHabit;

  const existingRow = findRow_(SHEETS.JURNAL, function (r) {
    return r.user_id === activeUser.user_id && formatDateCell_(r.tanggal) === tanggal;
  });

  let fotoUrl = existingRow ? String(existingRow.data.foto_belajar_url || '') : '';
  let fotoFileId = existingRow ? String(existingRow.data.foto_file_id || '') : '';

  const belajarDone = Boolean(detail.gemar_belajar && detail.gemar_belajar.done);

  // Bukti foto HANYA diperbolehkan untuk jurnal Gemar Belajar
  if (payload.removePhoto || !belajarDone) {
    if (fotoFileId) safeTrashFile_(fotoFileId);
    fotoUrl = '';
    fotoFileId = '';
  } else if (payload.fotoBelajar && payload.fotoBelajar.base64 && belajarDone) {
    if (fotoFileId) safeTrashFile_(fotoFileId);
    const saved = saveBelajarPhotoToDrive_(activeUser, tanggal, payload.fotoBelajar);
    fotoUrl = saved.url;
    fotoFileId = saved.fileId;
  }

  const checkedByParent = Boolean(payload.checked_by_parent);
  const nowISO = new Date().toISOString();
  const parentCheckedAt = checkedByParent
    ? existingRow && existingRow.data.checked_by_parent_at
      ? existingRow.data.checked_by_parent_at
      : nowISO
    : '';

  const record = {
    jurnal_id: existingRow ? existingRow.data.jurnal_id : 'JRN-' + activeUser.user_id + '-' + tanggal,
    tanggal: tanggal,
    user_id: activeUser.user_id,
    kelas_id: activeUser.kelas_id,
    tahun_ajaran: settings.tahun_ajaran,
    detail_json: JSON.stringify(detail),
    jml_selesai: completedCount,
    poin_harian: poinHarian,
    foto_belajar_url: fotoUrl,
    foto_file_id: fotoFileId,
    checked_by_parent: checkedByParent,
    parent_note: checkedByParent ? String(payload.parent_note || '').trim() : '',
    checked_by_parent_at: parentCheckedAt,
    updated_at: nowISO,
  };

  if (existingRow) {
    updateRowByIndex_(SHEETS.JURNAL, existingRow.rowIndex, record);
  } else {
    appendRow_(SHEETS.JURNAL, record);
  }

  return { journal: parseJournalRow_(record) };
}

function handleUpdateProfile_(activeUser, payload) {
  const row = findRow_(SHEETS.USERS, function (r) {
    return r.user_id === activeUser.user_id;
  });
  if (!row) throw new Error('Pengguna tidak ditemukan.');

  const updated = Object.assign({}, row.data);
  if (payload.avatar) updated.avatar = String(payload.avatar);
  if (payload.newPin) {
    if (String(updated.password_hash) !== hashPassword_(String(payload.oldPin || ''))) {
      throw new Error('PIN/Password lama tidak sesuai.');
    }
    if (String(payload.newPin).length < 4) {
      throw new Error('PIN/Password baru minimal 4 karakter.');
    }
    updated.password_hash = hashPassword_(String(payload.newPin));
  }
  updateRowByIndex_(SHEETS.USERS, row.rowIndex, updated);
  return { user: sanitizeUser_(updated, getRows_(SHEETS.KELAS)) };
}

function handleSaveApresiasi_(guru, payload) {
  const catatan = String(payload.catatan || '').trim();
  if (!catatan) throw new Error('Catatan apresiasi tidak boleh kosong.');
  const record = {
    apresiasi_id: genId_('APR'),
    tanggal: String(payload.tanggal || getTodayISO_()),
    siswa_id: String(payload.siswa_id || ''),
    guru_id: guru.user_id,
    guru_nama: guru.nama_lengkap,
    stiker: String(payload.stiker || 'hebat'),
    catatan: catatan,
    bonus_poin: Math.max(0, Math.min(20, Number(payload.bonus_poin || 0))),
    created_at: new Date().toISOString(),
  };
  appendRow_(SHEETS.APRESIASI, record);
  return { apresiasi: record };
}

function handleSaveSettings_(admin, payload) {
  const allowedKeys = [
    'nama_sekolah',
    'npsn',
    'alamat_sekolah',
    'nama_kepsek',
    'nip_kepsek',
    'tahun_ajaran',
    'semester',
    'max_backdate_days',
    'stars_per_habit',
    'logo_url',
  ];
  allowedKeys.forEach(function (k) {
    if (payload[k] !== undefined) {
      upsertSetting_(k, String(payload[k]));
    }
  });
  logAction_(admin.user_id, 'SAVE_SETTINGS', 'Memperbarui pengaturan sekolah.');
  return { settings: getPublicSettings_() };
}

function handleSaveKelas_(admin, payload) {
  const nama = String(payload.nama_kelas || '').trim();
  if (!nama) throw new Error('Nama kelas wajib diisi.');
  const settings = getPublicSettings_();

  if (payload.kelas_id) {
    const existing = findRow_(SHEETS.KELAS, function (r) {
      return r.kelas_id === payload.kelas_id;
    });
    if (!existing) throw new Error('Kelas tidak ditemukan.');
    const updated = {
      kelas_id: existing.data.kelas_id,
      nama_kelas: nama,
      tingkat: Number(payload.tingkat || existing.data.tingkat || 1),
      wali_kelas_id: String(payload.wali_kelas_id || ''),
      tahun_ajaran: settings.tahun_ajaran,
    };
    updateRowByIndex_(SHEETS.KELAS, existing.rowIndex, updated);
    return { kelas: updated };
  }

  const newKls = {
    kelas_id: genId_('KLS'),
    nama_kelas: nama,
    tingkat: Number(payload.tingkat || 1),
    wali_kelas_id: String(payload.wali_kelas_id || ''),
    tahun_ajaran: settings.tahun_ajaran,
  };
  appendRow_(SHEETS.KELAS, newKls);
  logAction_(admin.user_id, 'CREATE_KELAS', nama);
  return { kelas: newKls };
}

function handleDeleteKelas_(admin, payload) {
  const id = String(payload.kelas_id || '');
  const hasStudents = getRows_(SHEETS.USERS).some(function (u) {
    return u.role === 'siswa' && u.kelas_id === id;
  });
  if (hasStudents) {
    throw new Error('Kelas tidak bisa dihapus karena masih memiliki siswa.');
  }
  const existing = findRow_(SHEETS.KELAS, function (r) {
    return r.kelas_id === id;
  });
  if (existing) {
    getSS_().getSheetByName(SHEETS.KELAS).deleteRow(existing.rowIndex);
    logAction_(admin.user_id, 'DELETE_KELAS', id);
  }
  return { deleted: id };
}

function handleSaveUser_(admin, payload) {
  const username = String(payload.username || '').trim();
  const nama = String(payload.nama_lengkap || '').trim();
  if (!username || !nama) throw new Error('Username/NISN dan nama lengkap wajib diisi.');

  const allUsers = getRows_(SHEETS.USERS);
  if (payload.user_id) {
    const existing = findRow_(SHEETS.USERS, function (r) {
      return r.user_id === payload.user_id;
    });
    if (!existing) throw new Error('Pengguna tidak ditemukan.');
    const dup = allUsers.find(function (u) {
      return u.user_id !== payload.user_id && String(u.username).toLowerCase() === username.toLowerCase();
    });
    if (dup) throw new Error('Username/NISN sudah dipakai akun lain.');

    const updated = Object.assign({}, existing.data, {
      username: username,
      nama_lengkap: nama,
      nip: payload.nip !== undefined ? String(payload.nip) : existing.data.nip,
      role: payload.role || existing.data.role,
      kelas_id: payload.kelas_id !== undefined ? String(payload.kelas_id) : existing.data.kelas_id,
      avatar: payload.avatar || existing.data.avatar,
      status_aktif: payload.status_aktif !== undefined ? Boolean(payload.status_aktif) : existing.data.status_aktif,
    });
    if (payload.pin) updated.password_hash = hashPassword_(String(payload.pin));
    updateRowByIndex_(SHEETS.USERS, existing.rowIndex, updated);
    return { user: sanitizeUser_(updated, getRows_(SHEETS.KELAS)) };
  }

  const dup = allUsers.find(function (u) {
    return String(u.username).toLowerCase() === username.toLowerCase();
  });
  if (dup) throw new Error('Username/NISN sudah terdaftar.');

  const newUser = {
    user_id: genId_(payload.role === 'guru' ? 'USR-G' : payload.role === 'admin' ? 'USR-A' : 'USR-S'),
    username: username,
    password_hash: hashPassword_(String(payload.pin || '1234')),
    nama_lengkap: nama,
    nip: String(payload.nip || ''),
    role: String(payload.role || 'siswa'),
    kelas_id: String(payload.kelas_id || ''),
    avatar: String(payload.avatar || 'star'),
    status_aktif: true,
    created_at: new Date().toISOString(),
  };
  appendRow_(SHEETS.USERS, newUser);
  logAction_(admin.user_id, 'CREATE_USER', username);
  return { user: sanitizeUser_(newUser, getRows_(SHEETS.KELAS)) };
}

function handleDeleteUser_(admin, payload) {
  const id = String(payload.user_id || '');
  if (id === admin.user_id) throw new Error('Tidak dapat menghapus akun sendiri.');
  const existing = findRow_(SHEETS.USERS, function (r) {
    return r.user_id === id;
  });
  if (existing) {
    getSS_().getSheetByName(SHEETS.USERS).deleteRow(existing.rowIndex);
    logAction_(admin.user_id, 'DELETE_USER', id);
  }
  return { deleted: id };
}

function handleImportStudents_(admin, payload) {
  const rows = Array.isArray(payload.rows) ? payload.rows : [];
  const allUsers = getRows_(SHEETS.USERS);
  const existingSet = {};
  allUsers.forEach(function (u) {
    existingSet[String(u.username).toLowerCase()] = true;
  });
  const kelasList = getRows_(SHEETS.KELAS);

  let added = 0;
  let skipped = 0;
  rows.forEach(function (r) {
    const username = String(r.username || r.NISN || r.nisn || '').trim();
    const nama = String(r.nama_lengkap || r.Nama || r.nama || '').trim();
    const kelasName = String(r.kelas || r.Kelas || '').trim();
    const pin = String(r.pin || r.PIN || '1234').trim() || '1234';
    const avatar = String(r.avatar || 'star').trim() || 'star';

    if (!username || !nama || existingSet[username.toLowerCase()]) {
      skipped += 1;
      return;
    }
    const kls = kelasList.find(function (k) {
      return String(k.nama_kelas).toLowerCase() === kelasName.toLowerCase();
    });
    appendRow_(SHEETS.USERS, {
      user_id: genId_('USR-S'),
      username: username,
      password_hash: hashPassword_(pin),
      nama_lengkap: nama,
      nip: '',
      role: 'siswa',
      kelas_id: kls ? kls.kelas_id : '',
      avatar: avatar,
      status_aktif: true,
      created_at: new Date().toISOString(),
    });
    existingSet[username.toLowerCase()] = true;
    added += 1;
  });

  logAction_(admin.user_id, 'IMPORT_STUDENTS', 'Added: ' + added + ', Skipped: ' + skipped);
  return { added: added, skipped: skipped };
}

/* -------------------------------------------------------------------------- */
/*  5. PENYIMPANAN FOTO GEMAR BELAJAR DI GOOGLE DRIVE                         */
/* -------------------------------------------------------------------------- */
function saveBelajarPhotoToDrive_(user, tanggal, fotoObj) {
  let rootId = getSettingValue_('drive_folder_id');
  let rootFolder;
  try {
    rootFolder = rootId ? DriveApp.getFolderById(rootId) : DriveApp.createFolder('Foto Jurnal 7KAIH');
  } catch (e) {
    rootFolder = DriveApp.createFolder('Foto Jurnal 7KAIH');
  }
  upsertSetting_('drive_folder_id', rootFolder.getId());

  const monthName = tanggal.slice(0, 7);
  const monthFolder = getOrCreateSubFolder_(rootFolder, monthName);

  const bytes = Utilities.base64Decode(String(fotoObj.base64));
  const mime = String(fotoObj.mimeType || 'image/jpeg');
  const fileName = 'Belajar_' + user.username + '_' + tanggal + '_' + Date.now() + '.jpg';
  const blob = Utilities.newBlob(bytes, mime, fileName);

  const file = monthFolder.createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  const fileId = file.getId();
  return {
    fileId: fileId,
    url: 'https://drive.google.com/thumbnail?id=' + fileId + '&sz=w800',
  };
}

function getOrCreateSubFolder_(parent, name) {
  const it = parent.getFoldersByName(name);
  if (it.hasNext()) return it.next();
  return parent.createFolder(name);
}

function safeTrashFile_(fileId) {
  try {
    DriveApp.getFileById(fileId).setTrashed(true);
  } catch (e) {
    // abaikan jika file sudah terhapus
  }
}

/* -------------------------------------------------------------------------- */
/*  6. HELPER DATABASE, AUTH, & TANGGAL                                       */
/* -------------------------------------------------------------------------- */
function getSS_() {
  return SpreadsheetApp.getActiveSpreadsheet();
}

function withLock_(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    return fn();
  } finally {
    lock.releaseLock();
  }
}

function requireSession_(token) {
  if (!token) throw new Error('Anda belum login. Silakan masuk terlebih dahulu.');
  const userId = CacheService.getScriptCache().get('SESS_' + token);
  if (!userId) throw new Error('Sesi berakhir. Silakan login kembali.');
  const found = findRow_(SHEETS.USERS, function (r) {
    return r.user_id === userId && String(r.status_aktif) !== 'false';
  });
  if (!found) throw new Error('Akun tidak aktif atau tidak ditemukan.');
  return found.data;
}

function requireRole_(user, allowed) {
  if (allowed.indexOf(user.role) < 0) {
    throw new Error('Anda tidak memiliki izin untuk aksi ini.');
  }
}

function hashPassword_(plain) {
  const raw = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    String(plain),
    Utilities.Charset.UTF_8
  );
  return raw
    .map(function (b) {
      const v = b < 0 ? b + 256 : b;
      return ('0' + v.toString(16)).slice(-2);
    })
    .join('');
}

function getRows_(sheetName) {
  const sh = getSS_().getSheetByName(sheetName);
  if (!sh || sh.getLastRow() < 2) return [];
  const values = sh.getDataRange().getValues();
  const headers = values[0];
  return values.slice(1).map(function (row) {
    const obj = {};
    headers.forEach(function (h, i) {
      obj[h] = row[i];
    });
    return obj;
  });
}

function findRow_(sheetName, predicate) {
  const sh = getSS_().getSheetByName(sheetName);
  if (!sh || sh.getLastRow() < 2) return null;
  const values = sh.getDataRange().getValues();
  const headers = values[0];
  for (let i = 1; i < values.length; i++) {
    const obj = {};
    headers.forEach(function (h, col) {
      obj[h] = values[i][col];
    });
    if (predicate(obj)) {
      return { rowIndex: i + 1, data: obj };
    }
  }
  return null;
}

function appendRow_(sheetName, obj) {
  const sh = getSS_().getSheetByName(sheetName);
  const headers = HEADERS[sheetName];
  const row = headers.map(function (h) {
    return obj[h] !== undefined && obj[h] !== null ? obj[h] : '';
  });
  sh.appendRow(row);
}

function updateRowByIndex_(sheetName, rowIndex, obj) {
  const sh = getSS_().getSheetByName(sheetName);
  const headers = HEADERS[sheetName];
  const row = headers.map(function (h) {
    return obj[h] !== undefined && obj[h] !== null ? obj[h] : '';
  });
  sh.getRange(rowIndex, 1, 1, headers.length).setValues([row]);
}

function getSettingValue_(key) {
  const found = findRow_(SHEETS.SETTINGS, function (r) {
    return r.key === key;
  });
  return found ? String(found.data.value) : null;
}

function upsertSetting_(key, value) {
  const found = findRow_(SHEETS.SETTINGS, function (r) {
    return r.key === key;
  });
  if (found) {
    updateRowByIndex_(SHEETS.SETTINGS, found.rowIndex, { key: key, value: String(value) });
  } else {
    appendRow_(SHEETS.SETTINGS, { key: key, value: String(value) });
  }
}

function getPublicSettings_() {
  const rows = getRows_(SHEETS.SETTINGS);
  const obj = {};
  rows.forEach(function (r) {
    if (r.key && r.key !== 'drive_folder_id') {
      obj[r.key] = r.value;
    }
  });
  obj.max_backdate_days = Number(obj.max_backdate_days || 2);
  obj.stars_per_habit = Number(obj.stars_per_habit || 2);
  return obj;
}

function sanitizeUser_(user, kelasList) {
  const kls = (kelasList || []).find(function (k) {
    return k.kelas_id === user.kelas_id;
  });
  return {
    user_id: String(user.user_id || ''),
    username: String(user.username || ''),
    nama_lengkap: String(user.nama_lengkap || ''),
    nip: String(user.nip || ''),
    role: String(user.role || 'siswa'),
    kelas_id: String(user.kelas_id || ''),
    nama_kelas: kls ? String(kls.nama_kelas) : '',
    tingkat: kls ? Number(kls.tingkat) : null,
    avatar: String(user.avatar || 'star'),
    status_aktif: String(user.status_aktif) !== 'false',
  };
}

function parseJournalRow_(row) {
  let detail = {};
  try {
    detail = typeof row.detail_json === 'string' ? JSON.parse(row.detail_json || '{}') : row.detail || {};
  } catch (e) {
    detail = {};
  }
  return {
    jurnal_id: String(row.jurnal_id || ''),
    tanggal: formatDateCell_(row.tanggal),
    user_id: String(row.user_id || ''),
    kelas_id: String(row.kelas_id || ''),
    tahun_ajaran: String(row.tahun_ajaran || ''),
    detail: detail,
    jml_selesai: Number(row.jml_selesai || 0),
    poin_harian: Number(row.poin_harian || 0),
    foto_belajar_url: String(row.foto_belajar_url || ''),
    checked_by_parent: row.checked_by_parent === true || String(row.checked_by_parent) === 'true',
    parent_note: String(row.parent_note || ''),
    checked_by_parent_at: String(row.checked_by_parent_at || ''),
    updated_at: String(row.updated_at || ''),
  };
}

function formatDateCell_(val) {
  if (!val) return '';
  if (val instanceof Date) {
    return Utilities.formatDate(val, Session.getScriptTimeZone() || 'Asia/Jakarta', 'yyyy-MM-dd');
  }
  const s = String(val).trim();
  return s.length >= 10 ? s.slice(0, 10) : s;
}

function getTodayISO_() {
  return Utilities.formatDate(new Date(), Session.getScriptTimeZone() || 'Asia/Jakarta', 'yyyy-MM-dd');
}

function addDaysISO_(dateISO, delta) {
  const parts = dateISO.split('-').map(Number);
  const dt = new Date(parts[0], parts[1] - 1, parts[2]);
  dt.setDate(dt.getDate() + delta);
  return Utilities.formatDate(dt, Session.getScriptTimeZone() || 'Asia/Jakarta', 'yyyy-MM-dd');
}

function genId_(prefix) {
  return prefix + '-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
}

function logAction_(userId, aksi, keterangan) {
  try {
    appendRow_(SHEETS.LOG, {
      timestamp: new Date().toISOString(),
      user_id: userId,
      aksi: aksi,
      keterangan: String(keterangan || ''),
    });
  } catch (e) {
    // abaikan error logging
  }
}

function sortByDateDesc_(a, b) {
  return String(b.tanggal).localeCompare(String(a.tanggal));
}

function sortByCreatedDesc_(a, b) {
  return String(b.created_at).localeCompare(String(a.created_at));
}
