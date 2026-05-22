import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Edit3, Save, Printer, X,
  User, GraduationCap, MapPin, Shield,
  Users, Sword, CheckCircle2, FileText, AlertCircle
} from 'lucide-react';
import InputField from './ui/InputField';
import BoxedInput from './ui/BoxedInput';
import {
  FACULTIES, NATIONALITIES, REGIONS,
  FOREIGN_LANGUAGES, CITIZENSHIPS, MILITARY_STATUS
} from '../data/faculties';

const getFacultyLabel = (value) => {
  const f = FACULTIES.find(f => f.value === value);
  return f ? f.labelKr : value || '—';
};

const getProfileLabel = (facultyValue, profileValue) => {
  const f = FACULTIES.find(f => f.value === facultyValue);
  if (!f) return profileValue || '—';
  const p = f.profiles.find(p => p.value === profileValue);
  return p ? p.labelKr : profileValue || '—';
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

// Чистый текст-поле для print view
const PrintRow = ({ label, value }) => (
  <div className="flex flex-col gap-0.5 py-2 border-b border-slate-100">
    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</span>
    <span className="text-sm font-semibold text-slate-800">{value || '—'}</span>
  </div>
);

const AdminDetail = ({ id }) => {
  const [data, setData] = useState(null);
  const [editing, setEditing] = useState(false);
  const [editData, setEditData] = useState(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem('registrations') || '[]');
    const found = all.find(r => r.id === id);
    if (found) {
      setData(found);
      setEditData({ ...found });
    }
  }, [id]);

  const updateField = (field, value) => {
    setEditData(prev => {
      const next = { ...prev, [field]: value };
      if (field === 'faculty') next.specialty = '';
      return next;
    });
  };

  const handleSave = () => {
    const all = JSON.parse(localStorage.getItem('registrations') || '[]');
    const updated = all.map(r => r.id === id ? { ...editData } : r);
    localStorage.setItem('registrations', JSON.stringify(updated));
    setData({ ...editData });
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center dynamic-bg">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin mx-auto mb-4" />
          <p className="dynamic-text-muted">Жүктөлүүдө...</p>
        </div>
      </div>
    );
  }

  const isMale = (editData?.gender || data.gender) === 'эркек';
  const selectedFaculty = FACULTIES.find(f => f.value === (editData?.faculty || data.faculty));
  const profileOptions = selectedFaculty ? selectedFaculty.profiles : [];
  const current = editing ? editData : data;

  return (
    <>
    {/* ======= PRINT VIEW (printта гана чыгат) ======= */}
    <div className="print-only hidden">
      <div className="print-page" style={{ fontFamily: 'serif', padding: '0mm', maxWidth: '210mm', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'right', marginBottom: '8px', fontSize: '11px', lineHeight: '1.3' }}>
          <div>Б.Сыдыков атындагы</div>
          <div>Кыргыз-Өзбек Эл аралык</div>
          <div>университетинин ректору,</div>
          <div>профессор А.А.Мамасыдыковго</div>
        </div>

        <h1 style={{ textAlign: 'center', fontSize: '20px', fontWeight: 'bold', letterSpacing: '0.2em', textTransform: 'uppercase', margin: '10px 0 2px' }}>А Р Ы З</h1>
        <p style={{ textAlign: 'center', fontSize: '9px', color: '#666', marginBottom: '8px' }}>Заявление • Application</p>

        <hr style={{ borderTop: '1px solid #333', marginBottom: '8px' }} />

        {/* Факультет */}
        <div style={{ background: '#f8f9fa', padding: '6px 12px', borderRadius: '6px', marginBottom: '6px' }}>
          <div style={{ fontSize: '8px', fontWeight: 'bold', color: '#666', textTransform: 'uppercase', marginBottom: '2px' }}>Факультет</div>
          <div style={{ fontWeight: 'bold', fontSize: '12px' }}>{getFacultyLabel(data.faculty)}</div>
          <div style={{ fontSize: '8px', color: '#666', textTransform: 'uppercase', marginBottom: '1px', marginTop: '4px' }}>Адистиги / Профили</div>
          <div style={{ fontWeight: 'bold', fontSize: '11px' }}>
            {getProfileLabel(data.faculty, data.specialty)}
            {data.subject && ` — ${getSubjectLabel(data.faculty, data.specialty, data.subject)}`}
          </div>
        </div>

        {/* Study params */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px', marginBottom: '6px' }}>
          {[
            ['Негизи', data.studyType],
            ['Формасы', data.studyMode],
            ['Тили', data.studyLanguage],
          ].map(([label, val]) => (
            <div key={label} style={{ border: '1px solid #e2e8f0', borderRadius: '4px', padding: '4px 8px' }}>
              <div style={{ fontSize: '8px', color: '#999', textTransform: 'uppercase', fontWeight: 'bold' }}>{label}</div>
              <div style={{ fontSize: '11px', fontWeight: 'bold', marginTop: '1px' }}>{val}</div>
            </div>
          ))}
        </div>

        {/* Жеке маалымат */}
        <div style={{ marginBottom: '6px' }}>
          <div style={{ fontWeight: 'bold', fontSize: '11px', textTransform: 'uppercase', borderBottom: '1px solid #333', paddingBottom: '2px', marginBottom: '4px' }}>Өзүм жөнүндө</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px' }}>
            {[
              ['Фамилиясы', data.lastName], ['Аты', data.firstName], ['Атасынын аты', data.middleName],
              ['Туулган күнү', data.birthDate], ['Жынысы', data.gender], ['Улуту', data.nationality],
              ['Туулган областы', data.birthRegion], ['Туулган районы', data.birthDistrict], ['Туулган айылы', data.birthVillage],
            ].map(([label, val]) => (
              <div key={label} style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '2px', marginBottom: '2px' }}>
                <div style={{ fontSize: '8px', color: '#999', textTransform: 'uppercase', fontWeight: 'bold' }}>{label}</div>
                <div style={{ fontSize: '11px', fontWeight: 'bold' }}>{val || '—'}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Билими */}
        <div style={{ marginBottom: '6px' }}>
          <div style={{ fontWeight: 'bold', fontSize: '11px', textTransform: 'uppercase', borderBottom: '1px solid #333', paddingBottom: '2px', marginBottom: '4px' }}>Бүтүргөн окуу жайы</div>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '6px' }}>
            {[
              ['Окуу жайы', data.schoolName], ['Бүтүргөн жылы', data.graduationDate],
              ['Серия жана №', data.certNumber], ['Чет тили', data.foreignLanguage],
            ].map(([label, val]) => (
              <div key={label} style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '2px' }}>
                <div style={{ fontSize: '8px', color: '#999', textTransform: 'uppercase', fontWeight: 'bold' }}>{label}</div>
                <div style={{ fontSize: '11px', fontWeight: 'bold' }}>{val || '—'}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Дареги */}
        <div style={{ marginBottom: '6px' }}>
          <div style={{ fontWeight: 'bold', fontSize: '11px', textTransform: 'uppercase', borderBottom: '1px solid #333', paddingBottom: '2px', marginBottom: '4px' }}>Жашаган дареги</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px' }}>
            {[
              ['Атуулдугу', data.citizenship], ['Областы', data.resRegion], ['Району', data.resDistrict],
              ['Шаары/Айылы', data.resCity], ['Көчөсү, үйү', data.resStreet], ['Телефон', data.phone],
            ].map(([label, val]) => (
              <div key={label} style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '2px' }}>
                <div style={{ fontSize: '8px', color: '#999', textTransform: 'uppercase', fontWeight: 'bold' }}>{label}</div>
                <div style={{ fontSize: '11px', fontWeight: 'bold' }}>{val || '—'}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Паспорт */}
        <div style={{ marginBottom: '6px' }}>
          <div style={{ fontWeight: 'bold', fontSize: '11px', textTransform: 'uppercase', borderBottom: '1px solid #333', paddingBottom: '2px', marginBottom: '4px' }}>Паспорт</div>
          <div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr 1.2fr 2.8fr', gap: '6px' }}>
            {[
              ['Серия', data.passportSeries],
              ['Номери', data.passportNumber],
              ['Датасы', data.passportDate],
              ['Берген мекеме', data.passportOrg]
            ].map(([label, val]) => (
              <div key={label} style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '2px' }}>
                <div style={{ fontSize: '8px', color: '#999', textTransform: 'uppercase', fontWeight: 'bold' }}>{label}</div>
                <div style={{ fontSize: '11px', fontWeight: 'bold' }}>{val || '—'}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Аскердик (эркектер гана) */}
        {data.gender === 'эркек' && (
          <div style={{ marginBottom: '6px' }}>
            <div style={{ fontWeight: 'bold', fontSize: '11px', textTransform: 'uppercase', borderBottom: '1px solid #333', paddingBottom: '2px', marginBottom: '4px' }}>Аскердик эсеби</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 0.8fr 1.2fr 1.2fr 2.3fr', gap: '6px' }}>
              {[
                ['Абалы', data.militaryStatus],
                ['Серия', data.militarySeries],
                ['Номери', data.militaryNumber],
                ['Датасы', data.militaryDate],
                ['Комиссариат', data.militaryOrg]
              ].map(([label, val]) => (
                <div key={label} style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '2px' }}>
                  <div style={{ fontSize: '8px', color: '#999', textTransform: 'uppercase', fontWeight: 'bold' }}>{label}</div>
                  <div style={{ fontSize: '11px', fontWeight: 'bold' }}>{val || '—'}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Ата-энеси */}
        <div style={{ marginBottom: '12px' }}>
          <div style={{ fontWeight: 'bold', fontSize: '11px', textTransform: 'uppercase', borderBottom: '1px solid #333', paddingBottom: '2px', marginBottom: '4px' }}>Ата-энеси жөнүндө</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <div>
              <div style={{ fontSize: '9px', color: '#666', fontWeight: 'bold', marginBottom: '2px' }}>АТАСЫ</div>
              {[['Аты-жөнү', data.fatherName], ['Кесиби', data.fatherWork], ['Телефон', data.fatherPhone]].map(([label, val]) => (
                <div key={label} style={{ borderBottom: '1px solid #f0f0f0', padding: '1px 0' }}>
                  <span style={{ fontSize: '9px', color: '#999' }}>{label}: </span>
                  <span style={{ fontSize: '11px', fontWeight: 'bold' }}>{val || '—'}</span>
                </div>
              ))}
            </div>
            <div>
              <div style={{ fontSize: '9px', color: '#666', fontWeight: 'bold', marginBottom: '2px' }}>АПАСЫ</div>
              {[['Аты-жөнү', data.motherName], ['Кесиби', data.motherWork], ['Телефон', data.motherPhone]].map(([label, val]) => (
                <div key={label} style={{ borderBottom: '1px solid #f0f0f0', padding: '1px 0' }}>
                  <span style={{ fontSize: '9px', color: '#999' }}>{label}: </span>
                  <span style={{ fontSize: '11px', fontWeight: 'bold' }}>{val || '—'}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <p style={{ fontSize: '10px', fontStyle: 'italic', textDecoration: 'underline', marginBottom: '10px', lineHeight: '1.3' }}>
          ЖОЖго кабыл алуунун эрежеси, билим берүү укугуна күбөлөндүрүүчү лицензия менен таанышты(м).
        </p>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-end', marginBottom: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: 'bold' }}>Арызды толтурган датасы</span>
          <span style={{ fontSize: '11px' }}>" _______ " _________________ 2024-жыл</span>
        </div>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-end' }}>
          <span style={{ fontSize: '11px', fontWeight: 'bold', whiteSpace: 'nowrap' }}>Абитуриенттин же мыйзамдуу өкүлүнүн колу</span>
          <div style={{ flex: 1, borderBottom: '1.5px solid #333' }} />
        </div>
      </div>
    </div>

    {/* ======= SCREEN VIEW (printта жашырылат) ======= */}
    <div className="min-h-screen dynamic-bg text-[var(--theme-text-main)] no-print">
      {/* Topbar */}
      <div className="dynamic-card border-b sticky top-0 z-40 shadow-sm backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a href="#admin" className="p-2 rounded-xl border dynamic-border text-[var(--theme-text-muted)] hover:text-primary-600 hover:border-primary-200 transition-all">
              <ArrowLeft size={20} />
            </a>
            <div>
              <h1 className="text-lg font-black dynamic-text uppercase tracking-tight">
                {data.lastName} {data.firstName} {data.middleName}
              </h1>
              <p className="text-xs dynamic-text-muted opacity-80">
                Арыз ID: {data.id} •{' '}
                {data.submittedAt ? new Date(data.submittedAt).toLocaleString('ru-RU') : '—'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {saved && (
              <span className="text-green-600 text-sm font-bold flex items-center gap-1 mr-2 animate-bounce">
                <CheckCircle2 size={16} /> Сакталды
              </span>
            )}
            {editing ? (
              <>
                <button onClick={() => { setEditing(false); setEditData({ ...data }); }}
                  className="px-4 py-2 rounded-xl border border-red-500/20 text-red-500 font-bold text-sm hover:bg-red-500/10 hover:text-red-600 transition-all flex items-center gap-2 cursor-pointer">
                  <X size={16} /> Жокко чыгаруу
                </button>
                <button onClick={handleSave}
                  className="px-6 py-2 rounded-xl bg-primary-600 text-white font-bold text-sm hover:bg-primary-700 transition-all flex items-center gap-2 shadow-lg shadow-primary-600/20 cursor-pointer">
                  <Save size={16} /> Сактоо
                </button>
              </>
            ) : (
              <>
                <button onClick={() => setEditing(true)}
                  className="px-4 py-2 rounded-xl border dynamic-border text-[var(--theme-text-muted)] hover:text-primary-600 hover:border-primary-500/30 font-bold text-sm hover:bg-primary-500/5 transition-all flex items-center gap-2 cursor-pointer">
                  <Edit3 size={16} /> Өзгөртүү
                </button>
                <button onClick={handlePrint}
                  className="px-6 py-2 rounded-xl bg-primary-600 text-white font-bold text-sm hover:bg-primary-700 transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-primary-600/20">
                  <Printer size={16} /> Printke берүү
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8 space-y-6">
        {/* Faculty Card */}
        <div className="bg-primary-50 rounded-3xl p-8 border border-primary-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <InputField type="select" labelKr="Факультет" labelRu="Факультет"
              value={current.faculty}
              onChange={v => updateField('faculty', v)}
              options={FACULTIES.map(f => ({ value: f.value, labelKr: f.labelKr }))}
            />
            {current.faculty ? (
              <InputField type="select" labelKr="Адистиги / Профили" labelRu="Специальность"
                value={current.specialty}
                onChange={v => updateField('specialty', v)}
                options={FACULTIES.find(f => f.value === current.faculty)?.profiles || []}
              />
            ) : (
              <div className="flex items-center gap-2 h-12 px-4 rounded-xl border border-dashed border-primary-200 text-primary-400 bg-primary-50/50 text-sm">
                <AlertCircle size={16} /> Факультетти тандаңыз
              </div>
            )}
            {/* Subject Dropdown */}
            {profileOptions.find(p => p.value === current.specialty)?.subjects && (
              <InputField type="select" labelKr="Багыты / Предмети" labelRu="Направление"
                value={current.subject}
                onChange={v => updateField('subject', v)}
                options={profileOptions.find(p => p.value === current.specialty)?.subjects || []}
              />
            )}
          </div>
          <div className="grid grid-cols-3 gap-4">
            <InputField type="select" labelKr="Негизи" labelRu="Основание" value={current.studyType}
              onChange={v => updateField('studyType', v)}
              options={[{ value: 'бюджеттик', labelKr: 'Бюджеттик' }, { value: 'келишимдик', labelKr: 'Келишимдик' }]} />
            <InputField type="select" labelKr="Формасы" labelRu="Форма" value={current.studyMode}
              onChange={v => updateField('studyMode', v)}
              options={[{ value: 'күндүзгү', labelKr: 'Күндүзгү' }, { value: 'кечки', labelKr: 'Кечки' }, { value: 'сырткы', labelKr: 'Сырткы' }]} />
            <InputField type="select" labelKr="Тили" labelRu="Язык" value={current.studyLanguage}
              onChange={v => updateField('studyLanguage', v)}
              options={[{ value: 'кыргызча', labelKr: 'Кыргызча' }, { value: 'орусча', labelKr: 'Орусча' }, { value: 'өзбекче', labelKr: 'Өзбекче' }]} />
          </div>
        </div>

        {/* Personal Section */}
        <SectionCard icon={User} title="Өзүм жөнүндө" titleRu="О себе">
          <InputField labelKr="Фамилиясы" value={current.lastName} onChange={v => updateField('lastName', v)} />
          <InputField labelKr="Аты" value={current.firstName} onChange={v => updateField('firstName', v)} />
          <InputField labelKr="Атасынын аты" value={current.middleName} onChange={v => updateField('middleName', v)} />
          <div className="md:col-span-2">
            <InputField type="date" labelKr="Туулган күнү" labelRu="Дата рождения" value={current.birthDate} onChange={v => updateField('birthDate', v)} />
          </div>
          <InputField type="select" labelKr="Жынысы" value={current.gender} onChange={v => updateField('gender', v)}
            options={[{ value: 'эркек', labelKr: 'Эркек' }, { value: 'аял', labelKr: 'Аял' }]} />
          <InputField type="select" labelKr="Улуту" value={current.nationality} onChange={v => updateField('nationality', v)} options={NATIONALITIES} />
          <InputField labelKr="Туулган областы" value={current.birthRegion} onChange={v => updateField('birthRegion', v)} />
          <InputField labelKr="Туулган районы" value={current.birthDistrict} onChange={v => updateField('birthDistrict', v)} />
          <InputField labelKr="Туулган айылы / шаары" value={current.birthVillage} onChange={v => updateField('birthVillage', v)} />
        </SectionCard>

        {/* Education */}
        <SectionCard icon={GraduationCap} title="Бүтүргөн окуу жайы" titleRu="Образование">
          <div className="md:col-span-3">
            <InputField labelKr="Окуу жайдын аталышы" value={current.schoolName} onChange={v => updateField('schoolName', v)} />
          </div>
          <InputField type="number" placeholderKr="Мисалы: 2024" labelKr="Бүтүргөн жылы" labelRu="Год окончания" value={current.graduationDate} onChange={v => updateField('graduationDate', v)} />
          <div className="md:col-span-2">
            <InputField labelKr="Серия жана №" labelRu="Серия и №" placeholderKr="Аттестат / Диплом" value={current.certNumber} onChange={v => updateField('certNumber', v)} />
          </div>
          <InputField type="select" labelKr="Чет тили" value={current.foreignLanguage} onChange={v => updateField('foreignLanguage', v)} options={FOREIGN_LANGUAGES} />
        </SectionCard>

        {/* Address */}
        <SectionCard icon={MapPin} title="Жашаган дареги" titleRu="Адрес">
          <InputField type="select" labelKr="Атуулдугу" value={current.citizenship} onChange={v => updateField('citizenship', v)} options={CITIZENSHIPS} />
          <InputField labelKr="Областы" value={current.resRegion} onChange={v => updateField('resRegion', v)} />
          <InputField labelKr="Району" value={current.resDistrict} onChange={v => updateField('resDistrict', v)} />
          <InputField labelKr="Шаары / Айылы" value={current.resCity} onChange={v => updateField('resCity', v)} />
          <InputField labelKr="Көчөсү, үйү" value={current.resStreet} onChange={v => updateField('resStreet', v)} />
          <InputField labelKr="Телефон" value={current.phone} onChange={v => updateField('phone', v)} />
        </SectionCard>

        {/* Passport */}
        <SectionCard icon={Shield} title="Документтер" titleRu="Документы">
          <InputField labelKr="Серия" value={current.passportSeries} onChange={v => updateField('passportSeries', v)} />
          <InputField labelKr="Номери" value={current.passportNumber} onChange={v => updateField('passportNumber', v)} />
          <InputField labelKr="Датасы" type="date" value={current.passportDate} onChange={v => updateField('passportDate', v)} />
          <div className="md:col-span-3">
            <InputField labelKr="Берген мекеме" value={current.passportOrg} onChange={v => updateField('passportOrg', v)} />
          </div>
        </SectionCard>

        {/* Military (only for males) */}
        {isMale && (
          <SectionCard icon={Sword} title="Аскердик эсебинин маалыматы" titleRu="Воинский учёт">
            <div className="md:col-span-3 flex items-center gap-2 px-4 py-3 bg-blue-50 rounded-2xl border border-blue-100 text-blue-700 text-sm mb-2">
              <AlertCircle size={16} className="flex-shrink-0" />
              <span>Бул бөлүм <strong>фактат эркектер үчун гана</strong> толтурулат.</span>
            </div>
            <InputField type="select" labelKr="Аскердик абалы" value={current.militaryStatus} onChange={v => updateField('militaryStatus', v)} options={MILITARY_STATUS} />
            <InputField labelKr="Серия" value={current.militarySeries} onChange={v => updateField('militarySeries', v)} />
            <InputField labelKr="Номери" value={current.militaryNumber} onChange={v => updateField('militaryNumber', v)} />
            <InputField labelKr="Датасы" type="date" value={current.militaryDate} onChange={v => updateField('militaryDate', v)} />
            <div className="md:col-span-3">
              <InputField labelKr="Берген аскер комиссариаты" value={current.militaryOrg} onChange={v => updateField('militaryOrg', v)} />
            </div>
          </SectionCard>
        )}

        {/* Family */}
        <SectionCard icon={Users} title="Ата-энеси жөнүндө" titleRu="Семья">
          <div className="md:col-span-3 grid grid-cols-3 gap-6 dynamic-nested-bg p-6 rounded-2xl">
            <InputField labelKr="Атасы" value={current.fatherName} onChange={v => updateField('fatherName', v)} />
            <InputField labelKr="Кесиби" value={current.fatherWork} onChange={v => updateField('fatherWork', v)} />
            <InputField labelKr="Телефон" value={current.fatherPhone} onChange={v => updateField('fatherPhone', v)} />
          </div>
          <div className="md:col-span-3 grid grid-cols-3 gap-6 dynamic-nested-bg p-6 rounded-2xl mt-2">
            <InputField labelKr="Апасы" value={current.motherName} onChange={v => updateField('motherName', v)} />
            <InputField labelKr="Кесиби" value={current.motherWork} onChange={v => updateField('motherWork', v)} />
            <InputField labelKr="Телефон" value={current.motherPhone} onChange={v => updateField('motherPhone', v)} />
          </div>
        </SectionCard>
      </div>
    </div>
    </>
  );
};

// Reusable section card for admin detail
const SectionCard = ({ icon: Icon, title, titleRu, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="dynamic-card rounded-3xl border shadow-sm overflow-hidden"
  >
    <div className="flex items-center gap-3 px-8 py-5 border-b dynamic-border bg-[var(--theme-nested-bg)]">
      <div className="p-2.5 dynamic-bg rounded-xl shadow-sm border dynamic-border text-primary-600">
        <Icon size={20} strokeWidth={2.2} className="text-primary-500" />
      </div>
      <div>
        <h2 className="font-black dynamic-text text-base uppercase tracking-tight">{title}</h2>
        <span className="text-xs dynamic-text-muted italic opacity-85">{titleRu}</span>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
      {children}
    </div>
  </motion.div>
);

export default AdminDetail;
