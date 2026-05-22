import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, Search, Eye, Trash2, Download,
  ChevronRight, GraduationCap, Calendar,
  Phone, ShieldCheck, ArrowLeft, FileText,
  Filter, RefreshCw, UserCheck, Lock, LogOut,
  Shield
} from 'lucide-react';
import { FACULTIES } from '../data/faculties';

// ===== ADMIN CREDENTIAL (change this password) =====
const ADMIN_PASSWORD = 'admin2024';
const STORAGE_KEY = 'admin_authed';

const getFacultyLabel = (value) => {
  const f = FACULTIES.find(f => f.value === value);
  return f ? f.labelKr : value;
};

const getProfileLabel = (facultyValue, profileValue) => {
  const f = FACULTIES.find(f => f.value === facultyValue);
  if (!f) return profileValue;
  const p = f.profiles.find(p => p.value === profileValue);
  return p ? p.labelKr : profileValue;
};

const getSubjectLabel = (facultyValue, profileValue, subjectValue) => {
  if (!subjectValue) return '';
  const f = FACULTIES.find(f => f.value === facultyValue);
  if (!f) return subjectValue;
  const p = f.profiles.find(p => p.value === profileValue);
  if (!p || !p.subjects) return subjectValue;
  const s = p.subjects.find(s => s.value === subjectValue);
  return s ? s.labelKr : subjectValue;
};

// ===== LOGIN SCREEN =====
const AdminLogin = ({ onLogin }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem(STORAGE_KEY, '1');
      onLogin();
    } else {
      setError('Сырсөз туура эмес / Неверный пароль');
      setShake(true);
      setTimeout(() => setShake(false), 500);
      setPassword('');
    }
  };

  return (
    <div className="min-h-screen dynamic-bg flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-primary-600 rounded-3xl flex items-center justify-center mx-auto mb-5 shadow-xl shadow-primary-600/20">
            <Shield size={30} className="text-white" />
          </div>
          <h1 className="text-2xl font-black dynamic-text uppercase tracking-tight">Админ Панели</h1>
          <p className="text-sm dynamic-text-muted mt-1 italic">Кыргыз-Өзбек Эл аралык университети</p>
        </div>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          animate={shake ? { x: [-8, 8, -8, 8, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="dynamic-card rounded-3xl p-8 shadow-xl border"
        >
          <div className="mb-6">
            <label className="text-xs font-black dynamic-text-muted uppercase tracking-widest block mb-2">
              Сырсөз / Пароль
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 dynamic-text-muted opacity-60" />
              <input
                type="password"
                value={password}
                onChange={e => { setPassword(e.target.value); setError(''); }}
                placeholder="••••••••"
                autoFocus
                className="w-full h-12 pl-10 pr-4 rounded-2xl border dynamic-border bg-[var(--theme-input-bg)] focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 outline-none dynamic-text font-medium text-lg tracking-widest transition-all"
              />
            </div>
            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-red-500 text-xs font-semibold mt-2"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <button
            type="submit"
            className="w-full h-12 bg-primary-600 text-white rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-primary-700 active:scale-95 transition-all shadow-lg shadow-primary-600/20 cursor-pointer"
          >
            Кирүү / Войти
          </button>
        </motion.form>

        <p className="text-center text-xs dynamic-text-muted mt-6 italic opacity-85">
          Бул бет жалгыз администраторго гана ачык
        </p>
      </motion.div>
    </div>
  );
};

// ===== MAIN ADMIN PANEL =====
const AdminPanel = () => {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(STORAGE_KEY) === '1');
  const [registrations, setRegistrations] = useState([]);
  const [search, setSearch] = useState('');
  const [filterFaculty, setFilterFaculty] = useState('');

  const load = () => {
    const data = JSON.parse(localStorage.getItem('registrations') || '[]');
    setRegistrations(data.slice().reverse());
  };

  useEffect(() => { if (authed) load(); }, [authed]);

  const handleLogout = () => {
    sessionStorage.removeItem(STORAGE_KEY);
    setAuthed(false);
  };

  const handleDelete = (id) => {
    if (!confirm('Бул арызды өчүрөсүзбү?')) return;
    const updated = JSON.parse(localStorage.getItem('registrations') || '[]').filter(r => r.id !== id);
    localStorage.setItem('registrations', JSON.stringify(updated));
    load();
  };

  // Export to CSV
  const handleExport = () => {
    const all = JSON.parse(localStorage.getItem('registrations') || '[]');
    if (!all.length) return alert('Арыз жок');
    const headers = ['№', 'Фамилия', 'Аты', 'Атасынын аты', 'Факультет', 'Адистиги', 'Телефон', 'Жынысы', 'Туулган жери', 'Жөнөтүлгөн'];
    const rows = all.map((r, i) => [
      i + 1,
      r.lastName, r.firstName, r.middleName,
      getFacultyLabel(r.faculty), `${getProfileLabel(r.faculty, r.specialty)}${r.subject ? ' / ' + getSubjectLabel(r.faculty, r.specialty, r.subject) : ''}`,
      r.phone, r.gender, r.birthRegion,
      r.submittedAt ? new Date(r.submittedAt).toLocaleDateString('ru-RU') : ''
    ]);
    const csv = [headers, ...rows].map(row => row.map(c => `"${(c || '').toString().replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `arizalar_${new Date().toISOString().slice(0, 10)}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  if (!authed) return <AdminLogin onLogin={() => setAuthed(true)} />;

  const filtered = registrations.filter(r => {
    const fullName = `${r.lastName} ${r.firstName} ${r.middleName}`.toLowerCase();
    const matchSearch = !search || fullName.includes(search.toLowerCase()) || (r.phone || '').includes(search);
    const matchFaculty = !filterFaculty || r.faculty === filterFaculty;
    return matchSearch && matchFaculty;
  });

  return (
    <div className="min-h-screen dynamic-bg text-[var(--theme-text-main)] font-sans">
      {/* Header */}
      <div className="dynamic-card border-b sticky top-0 z-40 shadow-sm backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="p-2 rounded-xl border dynamic-border text-[var(--theme-text-muted)] hover:text-primary-600 hover:border-primary-200 transition-all"
            >
              <ArrowLeft size={20} />
            </a>
            <div>
              <h1 className="text-xl font-black dynamic-text uppercase tracking-tight">Админ Панели</h1>
              <p className="text-xs dynamic-text-muted italic">Кыргыз-Өзбек Эл аралык университети</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-primary-50 rounded-2xl px-4 py-2 flex items-center gap-2 border dynamic-border">
              <UserCheck size={18} className="text-primary-600" />
              <span className="text-primary-700 font-black text-lg">{registrations.length}</span>
              <span className="text-primary-500 text-xs font-semibold">арыз</span>
            </div>
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border dynamic-border text-[var(--theme-text-muted)] hover:text-green-600 hover:border-green-500/30 hover:bg-green-500/10 transition-all text-sm font-semibold cursor-pointer"
            >
              <Download size={16} />
              CSV
            </button>
            <button onClick={load} className="p-2.5 rounded-xl border dynamic-border text-[var(--theme-text-muted)] hover:text-primary-500 hover:border-primary-500/30 transition-all cursor-pointer">
              <RefreshCw size={18} />
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-red-500/20 text-red-500 hover:text-red-600 hover:bg-red-500/10 transition-all text-sm font-semibold cursor-pointer"
            >
              <LogOut size={16} />
              Чыгуу
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 dynamic-text-muted opacity-60" />
            <input
              type="text"
              placeholder="Аты-жөнү же телефон боюнча издөө..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full h-12 pl-11 pr-4 rounded-2xl border dynamic-border dynamic-card focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 outline-none text-sm transition-all shadow-sm"
            />
          </div>
          <div className="relative">
            <Filter size={16} className="absolute left-4 top-1/2 -translate-y-1/2 dynamic-text-muted opacity-60 pointer-events-none" />
            <select
              value={filterFaculty}
              onChange={e => setFilterFaculty(e.target.value)}
              className="h-12 pl-10 pr-8 rounded-2xl border dynamic-border dynamic-card focus:border-primary-500 outline-none text-sm transition-all shadow-sm appearance-none cursor-pointer min-w-[240px]"
            >
              <option value="" className="text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900">Бардык факультеттер</option>
              {FACULTIES.map(f => (
                <option key={f.value} value={f.value} className="text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900">{f.labelKr}</option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none dynamic-text-muted opacity-70">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 16 16">
                <path d="M7.247 11.14 2.451 5.658C2.185 5.355 2.401 5 2.737 5h9.526c.336 0 .552.355.286.658L7.753 11.14a.61.61 0 0 1-.506.223z"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {FACULTIES.slice(0, 4).map(fac => {
            const count = registrations.filter(r => r.faculty === fac.value).length;
            return (
              <div key={fac.value} className="dynamic-card rounded-2xl p-4 border shadow-sm">
                <p className="text-xs font-bold dynamic-text-muted leading-tight mb-1 line-clamp-2">{fac.labelKr.split(' ')[0]}</p>
                <p className="text-3xl font-black dynamic-text">{count}</p>
              </div>
            );
          })}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-32">
            <div className="w-20 h-20 bg-slate-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <FileText size={36} className="dynamic-text-muted opacity-60" />
            </div>
            <h3 className="text-xl font-black dynamic-text-muted uppercase tracking-tight">Арыз жок</h3>
            <p className="dynamic-text-muted text-sm mt-2 opacity-85">
              {registrations.length === 0 ? 'Азыртынча эч ким арыз толтурган жок' : 'Издөөгө дал келген нерсе табылган жок'}
            </p>
          </div>
        )}

        {/* Table */}
        {filtered.length > 0 && (
          <div className="dynamic-card rounded-3xl border shadow-sm overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-[var(--theme-nested-bg)] border-b dynamic-border text-xs font-black dynamic-text-muted uppercase tracking-widest">
              <div className="col-span-1">#</div>
              <div className="col-span-3">Аты-жөнү</div>
              <div className="col-span-3">Факультет / Адистик</div>
              <div className="col-span-2">Телефон</div>
              <div className="col-span-2">Жөнөтүлгөн</div>
              <div className="col-span-1 text-right">Иш</div>
            </div>

            {/* Rows */}
            <AnimatePresence>
              {filtered.map((reg, idx) => (
                <motion.div
                  key={reg.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03 }}
                  className="grid grid-cols-12 gap-4 px-6 py-4 border-b dynamic-border hover:bg-primary-500/10 transition-colors items-center group"
                >
                  <div className="col-span-1 dynamic-text-muted font-mono text-xs opacity-60">{idx + 1}</div>

                  <div className="col-span-3">
                    <p className="font-bold dynamic-text text-sm leading-tight">
                      {reg.lastName} {reg.firstName}
                    </p>
                    <p className="text-xs dynamic-text-muted font-medium mt-0.5 opacity-80">{reg.middleName || '—'}</p>
                  </div>

                  <div className="col-span-3">
                    <p className="text-xs font-semibold dynamic-text leading-snug">
                      {getFacultyLabel(reg.faculty) || '—'}
                    </p>
                    <p className="text-[11px] text-primary-500 mt-0.5 leading-tight font-medium">
                      {getProfileLabel(reg.faculty, reg.specialty) || '—'}
                      {reg.subject && <span className="block text-[10px] dynamic-text-muted mt-0.5 opacity-80" style={{lineHeight: 1.1}}>↳ {getSubjectLabel(reg.faculty, reg.specialty, reg.subject)}</span>}
                    </p>
                  </div>

                  <div className="col-span-2">
                    <p className="text-sm dynamic-text font-medium opacity-90">{reg.phone || '—'}</p>
                  </div>

                  <div className="col-span-2">
                    <p className="text-xs dynamic-text-muted">
                      {reg.submittedAt
                        ? new Date(reg.submittedAt).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: '2-digit' })
                        : '—'}
                    </p>
                    <p className="text-[10px] dynamic-text-muted opacity-60">
                      {reg.submittedAt
                        ? new Date(reg.submittedAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
                        : ''}
                    </p>
                  </div>

                  <div className="col-span-1 flex justify-end gap-1">
                    <a
                      href={`#admin/${reg.id}`}
                      className="p-2 rounded-xl text-[var(--theme-text-muted)] hover:text-primary-500 hover:bg-primary-500/10 transition-all"
                      title="Карап чыгуу"
                    >
                      <Eye size={16} />
                    </a>
                    <button
                      onClick={() => handleDelete(reg.id)}
                      className="p-2 rounded-xl text-[var(--theme-text-muted)] hover:text-red-500 hover:bg-red-500/10 transition-all cursor-pointer"
                      title="Өчүрүү"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
