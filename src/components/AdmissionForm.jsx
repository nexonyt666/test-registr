import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { 
  User, 
  GraduationCap, 
  MapPin, 
  FileText, 
  Users, 
  Shield, 
  Phone,
  Send,
  Building,
  CheckCircle2,
  Sword,
  BookOpen,
  AlertCircle
} from 'lucide-react';
import InputField from './ui/InputField';
import BoxedInput from './ui/BoxedInput';
import Section from './ui/Section';
import {
  FACULTIES,
  NATIONALITIES,
  REGIONS,
  FOREIGN_LANGUAGES,
  CITIZENSHIPS,
  MILITARY_STATUS,
} from '../data/faculties';

const AdmissionForm = () => {
  const [formData, setFormData] = useState({
    faculty: '', specialty: '', subject: '', studyType: 'бюджеттик', studyMode: 'күндүзгү', studyLanguage: 'кыргызча',
    lastName: '', firstName: '', middleName: '', birthDate: '', gender: 'эркек', nationality: '',
    birthRegion: '', birthDistrict: '', birthVillage: '', schoolName: '', graduationDate: '',
    certNumber: '', foreignLanguage: '', schoolAddress: '', citizenship: '', resRegion: '',
    resDistrict: '', resCity: '', resStreet: '', phone: '', passportSeries: '', passportNumber: '',
    passportDate: '', passportOrg: '', militaryStatus: '', militarySeries: '', militaryNumber: '', militaryDate: '',
    militaryOrg: '', fatherName: '', fatherWork: '', fatherPhone: '', motherName: '',
    motherWork: '', motherPhone: '', parentsAddress: '',
  });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const updateField = (field, value) => {
    setFormData(prev => {
      const next = { ...prev, [field]: value };
      // Профильди тазала эгер факультет өзгөрсө
      if (field === 'faculty') {
        next.specialty = '';
        next.subject = '';
      }
      if (field === 'specialty') {
        next.subject = '';
      }
      return next;
    });
  };

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error('Server error');
      setSubmitted(true);
    } catch {
      setSubmitError('Арыз жөнөтүлгөн жок. Кайра аракет кылыңыз.');
    } finally {
      setSubmitting(false);
    }
  };

  // Тандалган факультеттин профильдери
  const selectedFaculty = FACULTIES.find(f => f.value === formData.faculty);
  const profileOptions = selectedFaculty ? selectedFaculty.profiles : [];

  const isMale = formData.gender === 'эркек';

  const sections = [
    { id: 'personal', titleKr: 'Өзүм жөнүндө', titleRu: 'О себе', icon: User },
    { id: 'education', titleKr: 'Билими', titleRu: 'Образование', icon: GraduationCap },
    { id: 'address', titleKr: 'Дареги', titleRu: 'Адрес', icon: MapPin },
    { id: 'documents', titleKr: 'Документтер', titleRu: 'Документы', icon: Shield },
    ...(isMale ? [{ id: 'military', titleKr: 'Аскердик', titleRu: 'Воинский учёт', icon: Sword }] : []),
    { id: 'family', titleKr: 'Үй-бүлөсү', titleRu: 'Семья', icon: Users },
  ];

  return (
    <>
    {/* ===== ИЙГИЛИКТҮҮ ЖӨНӨТҮЛДҮ ЭКРАНЫ ===== */}
    {submitted && (
      <div className="fixed inset-0 dynamic-card backdrop-blur-md z-[100] flex items-center justify-center">
        <div className="text-center max-w-lg mx-auto px-8">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={48} className="text-green-500" />
          </motion.div>
          <h2 className="text-3xl font-black dynamic-text uppercase tracking-tight mb-3">Арыз кабыл алынды!</h2>
          <p className="dynamic-text-muted text-sm mb-2 opacity-80">Заявление успешно принято</p>
          <p className="dynamic-text-muted text-xs mb-10 italic opacity-70">
            {formData.lastName} {formData.firstName} — {new Date().toLocaleDateString('ru-RU')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => { setSubmitted(false); setFormData({ faculty: '', specialty: '', subject: '', studyType: 'бюджеттик', studyMode: 'күндүзгү', studyLanguage: 'кыргызча', lastName: '', firstName: '', middleName: '', birthDate: '', gender: 'эркек', nationality: '', birthRegion: '', birthDistrict: '', birthVillage: '', schoolName: '', graduationDate: '', certNumber: '', foreignLanguage: '', schoolAddress: '', citizenship: '', resRegion: '', resDistrict: '', resCity: '', resStreet: '', phone: '', passportSeries: '', passportNumber: '', passportDate: '', passportOrg: '', militaryStatus: '', militarySeries: '', militaryNumber: '', militaryDate: '', militaryOrg: '', fatherName: '', fatherWork: '', fatherPhone: '', motherName: '', motherWork: '', motherPhone: '', parentsAddress: '' }); }}
              className="px-8 py-3 bg-primary-500 text-white rounded-2xl font-bold hover:bg-primary-600 transition-all shadow-lg shadow-primary-500/20"
            >
              Жаңы арыз толтуруу
            </button>
          </div>
        </div>
      </div>
    )}

    <div className="relative min-h-screen dynamic-bg pb-24 text-[var(--theme-text-main)]">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-primary-500 origin-left z-50 shadow-sm shadow-primary-500/20"
        style={{ scaleX }}
      />

      {/* Side Navigation */}
      <nav className="fixed left-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-6 z-40">
        {sections.map((sec) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className="group flex items-center gap-4 transition-all"
          >
            <div className="p-2 rounded-xl dynamic-card shadow-premium text-[var(--theme-text-muted)] group-hover:text-primary-500 group-hover:border-primary-500 transition-all flex items-center justify-center">
              <sec.icon size={18} />
            </div>
            <div className="opacity-0 group-hover:opacity-100 transition-opacity dynamic-card border border-[var(--theme-border-color)] text-[var(--theme-text-main)] text-[10px] px-3 py-1 rounded-full uppercase font-bold tracking-widest whitespace-nowrap shadow-md">
              {sec.titleKr}
            </div>
          </a>
        ))}
      </nav>

      <div className="max-w-6xl mx-auto px-6 pt-12">
        {/* Header Section — кагаз форматка окшош */}
        <div className="flex justify-end mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-right max-w-xs"
          >
            <p className="text-[13px] font-semibold dynamic-text leading-relaxed opacity-90">
              Б.Сыдыков атындагы
            </p>
            <p className="text-[13px] font-semibold dynamic-text leading-relaxed opacity-90">
              Кыргыз-Өзбек Эл аралык
            </p>
            <p className="text-[13px] font-semibold dynamic-text leading-relaxed opacity-90">
              университетинин ректору,
            </p>
            <p className="text-[13px] font-semibold dynamic-text leading-relaxed opacity-90">
              профессор А.А.Мамасыдыковго
            </p>
            <div className="mt-1 border-t border-[var(--theme-border-color)] pt-1">
              <p className="text-[10px] dynamic-text-muted italic leading-relaxed opacity-85">
                Ректору Б.Сыдыков атындагы
              </p>
              <p className="text-[10px] dynamic-text-muted italic leading-relaxed opacity-85">
                Кыргызско-Узбекского университета,
              </p>
              <p className="text-[10px] dynamic-text-muted italic leading-relaxed opacity-85">
                профессору А.А. Мамасыдыкову
              </p>
            </div>
          </motion.div>
        </div>

        {/* Form Title */}
        <div className="text-center mb-24 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block"
          >
            <h1 className="text-7xl font-display font-black dynamic-text tracking-tighter uppercase mb-2">А Р Ы З</h1>
            <div className="flex items-center justify-center gap-4 text-xs font-black dynamic-text-muted uppercase tracking-[0.3em] font-sans opacity-80">
              <span>Заявление</span>
              <div className="w-2 h-2 rounded-full bg-primary-500" />
              <span>Application</span>
            </div>
          </motion.div>
        </div>

        <form onSubmit={handleSubmit} className="relative z-10">
          {/* Main Card */}
          <div className="dynamic-card rounded-[3rem] p-8 md:p-16 border shadow-xl">
            
            {/* ===== ТОП: Факультет жана Профиль ===== */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 p-10 bg-primary-500/10 rounded-[2.5rem] border border-primary-500/25 mb-20">
              
              {/* Факультет тандоо */}
              <div className="md:col-span-2">
                <InputField
                  type="select"
                  labelKr="Факультет"
                  labelRu="Факультет"
                  value={formData.faculty}
                  onChange={(v) => updateField('faculty', v)}
                  options={FACULTIES.map(f => ({ value: f.value, labelKr: f.labelKr, labelRu: f.labelRu }))}
                />
              </div>

              {/* Профиль / Адистик — факультет тандалгандан кийин гана */}
              <div className="md:col-span-2">
                {formData.faculty ? (
                  <InputField
                    type="select"
                    labelKr="Адистиги / Профили"
                    labelRu="Специальность / Профиль"
                    value={formData.specialty}
                    onChange={(v) => updateField('specialty', v)}
                    options={profileOptions}
                  />
                ) : (
                  <div className="flex items-center gap-3 h-12 px-4 rounded-xl border border-dashed border-[var(--theme-border-color)] bg-[var(--theme-nested-bg)] text-[var(--theme-text-muted)] opacity-85">
                    <AlertCircle size={16} />
                    <span className="text-sm font-medium">Башта факультетти тандаңыз / Сначала выберите факультет</span>
                  </div>
                )}
              </div>

              {/* Багыт / Предмет — профиль тандалгандан кийин гана (эгер болсо) */}
              {profileOptions.find(p => p.value === formData.specialty)?.subjects && (
                <div className="md:col-span-2">
                  <InputField
                    type="select"
                    labelKr="Багыты / Предмети"
                    labelRu="Направление / Предмет"
                    value={formData.subject}
                    onChange={(v) => updateField('subject', v)}
                    options={profileOptions.find(p => p.value === formData.specialty).subjects}
                  />
                </div>
              )}

              {/* Окуу параметрлери */}
              <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-8">
                <InputField type="select" labelKr="Негизи" labelRu="Основание" value={formData.studyType} onChange={(v) => updateField('studyType', v)} options={[{ value: 'бюджеттик', labelKr: 'Бюджеттик', labelRu: 'Бюджетный' }, { value: 'келишимдик', labelKr: 'Келишимдик', labelRu: 'Договорной' }]} />
                <InputField type="select" labelKr="Формасы" labelRu="Форма" value={formData.studyMode} onChange={(v) => updateField('studyMode', v)} options={[{ value: 'күндүзгү', labelKr: 'Күндүзгү', labelRu: 'Очная' }, { value: 'кечки', labelKr: 'Кечки', labelRu: 'Вечерняя' }, { value: 'сырткы', labelKr: 'Сырткы', labelRu: 'Заочная' }]} />
                <InputField type="select" labelKr="Тили" labelRu="Язык" value={formData.studyLanguage} onChange={(v) => updateField('studyLanguage', v)} options={[{ value: 'кыргызча', labelKr: 'Кыргызча', labelRu: 'Кыргызский' }, { value: 'орусча', labelKr: 'Орусча', labelRu: 'Русский' }, { value: 'өзбекче', labelKr: 'Өзбекче', labelRu: 'Узбекский' }]} />
              </div>
            </div>

            {/* ===== ЖЕКЕ МААЛЫМАТ ===== */}
            <Section id="personal" icon={User} titleKr="Өзүм жөнүндө" titleRu="О себе" delay={0.1}>
              <InputField labelKr="Фамилиясы" labelRu="Фамилия" value={formData.lastName} onChange={(v) => updateField('lastName', v)} />
              <InputField labelKr="Аты" labelRu="Имя" value={formData.firstName} onChange={(v) => updateField('firstName', v)} />
              <InputField labelKr="Атасынын аты" labelRu="Отчество" value={formData.middleName} onChange={(v) => updateField('middleName', v)} />
              <div className="lg:col-span-2">
                <InputField type="date" labelKr="Туулган күнү" labelRu="Дата рождения" value={formData.birthDate} onChange={(v) => updateField('birthDate', v)} />
              </div>
              <InputField
                type="select"
                labelKr="Жынысы"
                labelRu="Пол"
                value={formData.gender}
                onChange={(v) => updateField('gender', v)}
                options={[
                  { value: 'эркек', labelKr: 'Эркек', labelRu: 'Мужской' },
                  { value: 'аял', labelKr: 'Аял', labelRu: 'Женский' }
                ]}
              />
              <InputField
                type="select"
                labelKr="Улуту"
                labelRu="Национальность"
                value={formData.nationality}
                onChange={(v) => updateField('nationality', v)}
                options={NATIONALITIES}
              />
              <InputField labelKr="Туулган областы" labelRu="Область рождения" value={formData.birthRegion} onChange={(v) => updateField('birthRegion', v)} />
              <InputField labelKr="Туулган районы" labelRu="Район рождения" value={formData.birthDistrict} onChange={(v) => updateField('birthDistrict', v)} />
              <InputField labelKr="Туулган айылы / шаары" labelRu="Село / Город рождения" value={formData.birthVillage} onChange={(v) => updateField('birthVillage', v)} />
            </Section>

            {/* ===== БИЛИМИ ===== */}
            <Section id="education" icon={GraduationCap} titleKr="Бүтүргөн окуу жайы" titleRu="Образование" delay={0.2}>
              <div className="lg:col-span-2">
                <InputField labelKr="Окуу жайдын аталышы" labelRu="Название учебного заведения" value={formData.schoolName} onChange={(v) => updateField('schoolName', v)} />
              </div>
              <InputField type="number" labelKr="Бүтүргөн жылы" labelRu="Год окончания" placeholderKr="Мисалы: 2024" value={formData.graduationDate} onChange={(v) => updateField('graduationDate', v)} />
              <div className="lg:col-span-2">
                <InputField labelKr="Серия жана №" labelRu="Серия и №" placeholderKr="Аттестат / Диплом" value={formData.certNumber} onChange={(v) => updateField('certNumber', v)} />
              </div>
              <InputField
                type="select"
                labelKr="Чет тили"
                labelRu="Иностранный язык"
                value={formData.foreignLanguage}
                onChange={(v) => updateField('foreignLanguage', v)}
                options={FOREIGN_LANGUAGES}
              />
            </Section>

            {/* ===== ДАРЕГИ ===== */}
            <Section id="address" icon={MapPin} titleKr="Жашаган дареги" titleRu="Адрес проживания" delay={0.3}>
              <InputField
                type="select"
                labelKr="Атуулдугу"
                labelRu="Гражданство"
                value={formData.citizenship}
                onChange={(v) => updateField('citizenship', v)}
                options={CITIZENSHIPS}
              />
              <InputField labelKr="Областы" labelRu="Область" value={formData.resRegion} onChange={(v) => updateField('resRegion', v)} />
              <InputField labelKr="Району" labelRu="Район" value={formData.resDistrict} onChange={(v) => updateField('resDistrict', v)} />
              <InputField labelKr="Шаары / Айылы" labelRu="Город / Село" value={formData.resCity} onChange={(v) => updateField('resCity', v)} />
              <InputField labelKr="Көчөсү, үйү" labelRu="Улица, дом" value={formData.resStreet} onChange={(v) => updateField('resStreet', v)} />
              <InputField labelKr="Телефон" labelRu="Телефон" value={formData.phone} onChange={(v) => updateField('phone', v)} />
            </Section>

            {/* ===== ДОКУМЕНТТЕР ===== */}
            <Section id="documents" icon={Shield} titleKr="Документтер" titleRu="Документы" delay={0.4}>
              <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 dynamic-nested-bg p-10 rounded-[2rem]">
                <div className="lg:col-span-1">
                  <h3 className="text-lg font-black dynamic-text uppercase italic flex items-center gap-2">
                    <FileText size={20} className="text-primary-500"/> Паспорт
                  </h3>
                  <span className="text-[10px] font-bold dynamic-text-muted uppercase tracking-widest block mt-1 opacity-80">Паспортные данные</span>
                </div>
                <InputField labelKr="Серия" labelRu="Серия" value={formData.passportSeries} onChange={(v) => updateField('passportSeries', v)} />
                <InputField labelKr="Номери" labelRu="Номер" value={formData.passportNumber} onChange={(v) => updateField('passportNumber', v)} />
                <InputField labelKr="Датасы" labelRu="Дата выдачи" type="date" value={formData.passportDate} onChange={(v) => updateField('passportDate', v)} />
                <div className="lg:col-span-4">
                  <InputField labelKr="Берген мекеме" labelRu="Выдавший орган" value={formData.passportOrg} onChange={(v) => updateField('passportOrg', v)} />
                </div>
              </div>
            </Section>

            {/* ===== АСКЕРДИК БИЛЕТ (ЭРКЕКТЕР ГАНА) ===== */}
            {isMale && (
              <Section id="military" icon={Sword} titleKr="Аскердик эсебинин маалыматы" titleRu="Сведения о воинском учёте" delay={0.45}>
                {/* Эскертме */}
                <div className="lg:col-span-3 flex items-start gap-3 px-5 py-4 bg-primary-500/15 rounded-2xl border border-primary-500/25 mb-2">
                  <AlertCircle size={18} className="text-primary-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm dynamic-text font-medium leading-relaxed opacity-95">
                    Бул бөлүм <strong>факат эркектер үчун гана</strong> толтурулат. / 
                    Этот раздел заполняется <strong>только для мужчин</strong>.
                  </p>
                </div>

                <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 dynamic-nested-bg p-10 rounded-[2rem]">
                  <div className="lg:col-span-1">
                    <h3 className="text-lg font-black dynamic-text uppercase italic flex items-center gap-2">
                      <Sword size={20} className="text-primary-500"/> Аскердик
                    </h3>
                    <span className="text-[10px] font-bold dynamic-text-muted uppercase tracking-widest block mt-1 opacity-80">Воинский билет</span>
                  </div>
                  <div className="lg:col-span-3">
                    <InputField
                      type="select"
                      labelKr="Аскердик абалы"
                      labelRu="Воинский статус"
                      value={formData.militaryStatus}
                      onChange={(v) => updateField('militaryStatus', v)}
                      options={MILITARY_STATUS}
                    />
                  </div>
                  <InputField labelKr="Серия" labelRu="Серия" value={formData.militarySeries} onChange={(v) => updateField('militarySeries', v)} />
                  <InputField labelKr="Номери" labelRu="Номер" value={formData.militaryNumber} onChange={(v) => updateField('militaryNumber', v)} />
                  <InputField labelKr="Датасы" labelRu="Дата выдачи" type="date" value={formData.militaryDate} onChange={(v) => updateField('militaryDate', v)} />
                  <div className="lg:col-span-4">
                    <InputField labelKr="Берген аскер комиссариаты" labelRu="Выдавший военкомат" value={formData.militaryOrg} onChange={(v) => updateField('militaryOrg', v)} />
                  </div>
                </div>
              </Section>
            )}

            {/* ===== ҮЙ-БҮЛӨСҮ ===== */}
            <Section id="family" icon={Users} titleKr="Ата-энеси жөнүндө" titleRu="Сведения о родителях" delay={0.5}>
              <div className="lg:col-span-3 space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-10 dynamic-nested-bg rounded-[2rem] shadow-sm">
                  <InputField labelKr="Атасы" labelRu="Отец (Ф.И.О.)" value={formData.fatherName} onChange={(v) => updateField('fatherName', v)} />
                  <InputField labelKr="Кесиби" labelRu="Должность / Профессия" value={formData.fatherWork} onChange={(v) => updateField('fatherWork', v)} />
                  <InputField labelKr="Телефон" labelRu="Телефон" value={formData.fatherPhone} onChange={(v) => updateField('fatherPhone', v)} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-10 dynamic-nested-bg rounded-[2rem] shadow-sm">
                  <InputField labelKr="Апасы" labelRu="Мать (Ф.И.О.)" value={formData.motherName} onChange={(v) => updateField('motherName', v)} />
                  <InputField labelKr="Кесиби" labelRu="Должность / Профессия" value={formData.motherWork} onChange={(v) => updateField('motherWork', v)} />
                  <InputField labelKr="Телефон" labelRu="Телефон" value={formData.motherPhone} onChange={(v) => updateField('motherPhone', v)} />
                </div>
              </div>
            </Section>

            {/* ===== КЕПИЛДИК + ЖӨНӨТҮҮ (экранда гана, printта жок) ===== */}
            <div className="mt-20 p-10 bg-slate-950/90 border border-[var(--theme-border-color)] rounded-[2.5rem] text-white/90 relative overflow-hidden shadow-2xl shadow-slate-900/40 no-print">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500 filter blur-[100px] opacity-20 -mr-32 -mt-32" />
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <CheckCircle2 size={24} className="text-primary-500" />
                    <h4 className="text-lg font-black uppercase tracking-tight leading-none italic">Кепилдик</h4>
                  </div>
                  <p className="text-sm font-medium leading-relaxed opacity-70 italic max-w-2xl">
                    ЖОЖго кабыл алуунун эрежеси, билим берүү укугуна күбөлөндүрүүчү лицензия менен тааныштым. С правилами приема в ВУЗ, лицензией на право образовательной деятельности ознакомлен(а).
                  </p>
                </div>
                <div className="flex flex-col items-center gap-3">
                  {submitError && (
                    <p className="text-red-400 text-sm font-semibold text-center">{submitError}</p>
                  )}
                  <motion.button
                    whileHover={{ scale: submitting ? 1 : 1.05, boxShadow: submitting ? 'none' : '0 20px 40px -5px var(--theme-primary-500)' }}
                    whileTap={{ scale: submitting ? 1 : 0.95 }}
                    type="submit"
                    disabled={submitting}
                    className="w-full md:w-auto px-12 py-5 bg-primary-500 text-white rounded-[1.5rem] font-display font-black text-lg flex items-center justify-center gap-4 group uppercase tracking-widest shadow-xl shadow-primary-500/30 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <Send size={24} className={submitting ? 'animate-pulse' : 'group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform'} />
                    {submitting ? 'Жөнөтүлүүдө...' : 'Жөнөтүү'}
                  </motion.button>
                </div>
              </div>
            </div>

            {/* ===== КАГАЗ ФОРМАСЫНЫН FOOTER (printта чыгат) ===== */}
            <div className="mt-16 pt-12 border-t-2 border-slate-300 space-y-10 print-footer px-2">

              {/* Кепилдик тексти */}
              <p className="text-base text-slate-800 italic leading-loose font-medium"
                style={{ textDecoration: 'underline', textDecorationStyle: 'solid', textUnderlineOffset: '5px' }}>
                ЖОЖго кабыл алуунун эрежеси, билим берүү укугуна күбөлөндүрүүчү лицензия менен таанышты(м).
                <span className="not-italic opacity-70 ml-2 text-sm">
                  (С правилами приема в ВУЗ, лицензией на право образовательной деятельности ознакомлен(а).)
                </span>
              </p>

              {/* Дата */}
              <div className="flex items-end gap-3 flex-wrap">
                <span className="text-base font-bold text-slate-800 tracking-wide">Арызды толтурган датасы</span>
                <span className="text-lg font-bold text-slate-700 pb-1">"</span>
                <div className="border-b-[2.5px] border-slate-500 w-16 mb-1" />
                <span className="text-lg font-bold text-slate-700 pb-1">"</span>
                <div className="border-b-[2.5px] border-slate-500 w-44 mb-1" />
                <span className="text-base font-bold text-slate-800 tracking-wide">2024-жыл</span>
              </div>

              {/* Кол коюу */}
              <div className="flex items-end gap-4 flex-wrap">
                <span className="text-base font-bold text-slate-800 tracking-wide whitespace-nowrap">
                  Абитуриенттин же мыйзамдуу өкүлүнүн колу
                </span>
                <div className="border-b-[2.5px] border-slate-500 flex-1 min-w-[200px] mb-1" />
              </div>

            </div>

          </div>
        </form>

        <div className="mt-20 flex flex-col items-center gap-8 opacity-40 no-print">
          <div className="w-px h-20 bg-gradient-to-b from-slate-400 to-transparent" />
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-500 text-center">
            Kyrgyz-Uzbek International University • Admission 2024
          </p>
        </div>
      </div>
    </div>
    </>
  );
};

export default AdmissionForm;
