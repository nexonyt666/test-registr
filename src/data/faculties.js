// Кыргыз-Өзбек Эл аралык университетинин факультеттери жана адистиктери

export const FACULTIES = [
  {
    value: 'hum_ped',
    labelKr: 'Гуманитардык-педагогикалык факультети',
    labelRu: 'Гуманитарно-педагогический факультет',
    profiles: [
      {
        value: '550700',
        labelKr: 'Педагогика',
        labelRu: 'Педагогика',
        subjects: [
          { value: 'primary_edu', labelKr: 'Башталгыч билим берүүнүн педагогикасы жана методикасы', labelRu: 'Педагогика и методика начального образования' },
          { value: 'preschool_edu', labelKr: 'Мектепке чейинки билим берүүнүн педагогикасы жана методикасы', labelRu: 'Педагогика и методика дошкольного образования' }
        ]
      },
      {
        value: '532000',
        labelKr: 'Дене тарбия (ЖРТ талап кылынбайт)',
        labelRu: 'Физическая культура',
      },
      {
        value: '530300',
        labelKr: 'Психология',
        labelRu: 'Психология',
      },
    ],
  },
  {
    value: 'eng_tech',
    labelKr: 'Инженердик-технологиялык факультети',
    labelRu: 'Инженерно-технологический факультет',
    profiles: [
      {
        value: '710100',
        labelKr: 'Информатика жана эсептөө техникасы (кош диплом: Кыргызстан-Россия)',
        labelRu: 'Информатика и вычислительная техника',
      },
      {
        value: '570700',
        labelKr: 'Костюм жана текстиль искусствосу',
        labelRu: 'Искусство костюма и текстиля',
      },
      {
        value: '640200',
        labelKr: 'Электроэнергетика жана электротехника',
        labelRu: 'Электроэнергетика и электротехника',
      },
      {
        value: '610300',
        labelKr: 'Агроинженерия',
        labelRu: 'Агроинженерия',
      },
      {
        value: '670200',
        labelKr: 'Транспорттук-технологиялык машиналарды жана комплекстерди эксплуатациялоо',
        labelRu: 'Эксплуатация транспортно-технологических машин и комплексов',
      },
      {
        value: '740700',
        labelKr: 'Женил өнөр жай буюмдарынын технологиясы жана конструкциялоо',
        labelRu: 'Технология и конструирование изделий лёгкой промышленности',
      },
      {
        value: '550800',
        labelKr: 'Кесиптик билим берүү',
        labelRu: 'Профессиональное обучение',
      },
      {
        value: '570400',
        labelKr: 'Дизайн (ЖРТ талап кылынбайт)',
        labelRu: 'Дизайн',
      },
      {
        value: '570025',
        labelKr: 'Графика (ЖРТ талап кылынбайт)',
        labelRu: 'Графика',
      },
      {
        value: '630400',
        labelKr: 'Нефтегаз иши',
        labelRu: 'Нефтегазовое дело',
      },
    ],
  },
  {
    value: 'nat_math',
    labelKr: 'Табигый-математикалык факультети',
    labelRu: 'Естественно-математический факультет',
    profiles: [
      {
        value: '550200',
        labelKr: 'Физика-математикалык билим берүү',
        labelRu: 'Физико-математическое образование',
        subjects: [
          { value: 'physics', labelKr: 'Физика', labelRu: 'Физика' },
          { value: 'math', labelKr: 'Математика', labelRu: 'Математика' },
          { value: 'informatics', labelKr: 'Информатика', labelRu: 'Информатика' }
        ]
      },
      {
        value: '550100',
        labelKr: 'Табигый-илимий билим берүү',
        labelRu: 'Естественнонаучное образование',
        subjects: [
          { value: 'chemistry', labelKr: 'Химия', labelRu: 'Химия' },
          { value: 'biology', labelKr: 'Биология', labelRu: 'Биология' },
          { value: 'geography', labelKr: 'География', labelRu: 'География' }
        ]
      },
      {
        value: '710200',
        labelKr: 'Колдонмо математика жана информатика',
        labelRu: 'Прикладная математика и информатика',
      },
      {
        value: '710300',
        labelKr: 'Колдонмо информатика',
        labelRu: 'Прикладная информатика',
      },
      {
        value: 'math_inf',
        labelKr: 'Математика (кошумча информатика багыты)',
        labelRu: 'Математика (доп. направление: информатика)',
      },
      {
        value: 'phys_inf',
        labelKr: 'Физика (кошумча информатика багыты)',
        labelRu: 'Физика (доп. направление: информатика)',
      },
      {
        value: 'chem_bio',
        labelKr: 'Химия (кошумча биология багыты)',
        labelRu: 'Химия (доп. направление: биология)',
      },
      {
        value: '520800',
        labelKr: 'Экология жана жаратылышты пайдалануу',
        labelRu: 'Экология и природопользование',
      },
      {
        value: '600200',
        labelKr: 'Туризм',
        labelRu: 'Туризм',
      },
    ],
  },
  {
    value: 'philology',
    labelKr: 'Филологиялык факультети',
    labelRu: 'Филологический факультет',
    profiles: [
      {
        value: '550400_eng',
        labelKr: 'Филологиялык билим берүү: Англис тили',
        labelRu: 'Филологическое образование: Английский язык',
      },
      {
        value: '550400_kyr',
        labelKr: 'Филологиялык билим берүү: Кыргыз тили жана адабияты',
        labelRu: 'Филологическое образование: Кыргызский язык и литература',
      },
      {
        value: '550400_rus',
        labelKr: 'Филологиялык билим берүү: Орус тили жана адабияты',
        labelRu: 'Филологическое образование: Русский язык и литература',
      },
      {
        value: '550400_eng_deu',
        labelKr: 'Филологиялык билим берүү: Англис тили, кошумча немис тили',
        labelRu: 'Филологическое образование: Английский + немецкий язык',
      },
      {
        value: '531100',
        labelKr: 'Лингвистика',
        labelRu: 'Лингвистика',
      },
      {
        value: '550400_hist',
        labelKr: 'Социалдык-экономикалык билим берүү (тарых)',
        labelRu: 'Социально-экономическое образование (история)',
      },
    ],
  },
  {
    value: 'law_econ',
    labelKr: 'Юридика-экономикалык факультети',
    labelRu: 'Юридико-экономический факультет',
    profiles: [
      {
        value: '530500',
        labelKr: 'Юриспруденция',
        labelRu: 'Юриспруденция',
      },
      {
        value: '530004',
        labelKr: 'Бажы иши',
        labelRu: 'Таможенное дело',
      },
      {
        value: '580100',
        labelKr: 'Экономика (кош диплом: Кыргызстан-Россия)',
        labelRu: 'Экономика (двойной диплом: Кыргызстан-Россия)',
        subjects: [
          { value: 'fin_cred', labelKr: 'Каржы жана насыя', labelRu: 'Финансы и кредит' },
          { value: 'acc_audit', labelKr: 'Бухгалтердик эсеп, анализ аудит', labelRu: 'Бухгалтерский учет, анализ и аудит' },
          { value: 'econ_manage', labelKr: 'Ишканалардын экономикасы жана башкаруу', labelRu: 'Экономика и управление предприятием' },
          { value: 'tax_sec', labelKr: 'Салык жана салык салуу, экономикалык коопсуздук', labelRu: 'Налоги и налогообложение, экономическая безопасность' }
        ]
      },
      {
        value: '540200',
        labelKr: 'Социалдык иш',
        labelRu: 'Социальная работа',
      },
      {
        value: '580200',
        labelKr: 'Менеджмент',
        labelRu: 'Менеджмент',
      },
      {
        value: '580500',
        labelKr: 'Бизнес-информатика (кош диплом: Кыргызстан-Россия)',
        labelRu: 'Бизнес-информатика',
      },
    ],
  },
];

export const NATIONALITIES = [
  { value: 'kyrgyz', labelKr: 'Кыргыз', labelRu: 'Кыргыз' },
  { value: 'uzbek', labelKr: 'Өзбек', labelRu: 'Узбек' },
  { value: 'kazakh', labelKr: 'Казак', labelRu: 'Казах' },
  { value: 'russian', labelKr: 'Орус', labelRu: 'Русский' },
  { value: 'tajik', labelKr: 'Тажик', labelRu: 'Таджик' },
  { value: 'uighur', labelKr: 'Уйгур', labelRu: 'Уйгур' },
  { value: 'dungan', labelKr: 'Дунган', labelRu: 'Дунган' },
  { value: 'other', labelKr: 'Башка', labelRu: 'Другой' },
];

export const REGIONS = [
  { value: 'chui', labelKr: 'Чүй облусу', labelRu: 'Чуйская область' },
  { value: 'osh', labelKr: 'Ош облусу', labelRu: 'Ошская область' },
  { value: 'jalal_abad', labelKr: 'Жалал-Абад облусу', labelRu: 'Джалал-Абадская область' },
  { value: 'issyk_kul', labelKr: 'Ысык-Көл облусу', labelRu: 'Иссык-Кульская область' },
  { value: 'naryn', labelKr: 'Нарын облусу', labelRu: 'Нарынская область' },
  { value: 'talas', labelKr: 'Талас облусу', labelRu: 'Таласская область' },
  { value: 'batken', labelKr: 'Баткен облусу', labelRu: 'Баткенская область' },
  { value: 'bishkek', labelKr: 'Бишкек шаары', labelRu: 'город Бишкек' },
  { value: 'osh_city', labelKr: 'Ош шаары', labelRu: 'город Ош' },
];

export const FOREIGN_LANGUAGES = [
  { value: 'english', labelKr: 'Англис тили', labelRu: 'Английский язык' },
  { value: 'russian', labelKr: 'Орус тили', labelRu: 'Русский язык' },
  { value: 'german', labelKr: 'Немис тили', labelRu: 'Немецкий язык' },
  { value: 'french', labelKr: 'Француз тили', labelRu: 'Французский язык' },
  { value: 'chinese', labelKr: 'Кытай тили', labelRu: 'Китайский язык' },
  { value: 'arabic', labelKr: 'Арап тили', labelRu: 'Арабский язык' },
  { value: 'turkish', labelKr: 'Түрк тили', labelRu: 'Турецкий язык' },
];

export const CITIZENSHIPS = [
  { value: 'kg', labelKr: 'Кыргызстан', labelRu: 'Кыргызстан' },
  { value: 'uz', labelKr: 'Өзбекстан', labelRu: 'Узбекистан' },
  { value: 'kz', labelKr: 'Казакстан', labelRu: 'Казахстан' },
  { value: 'ru', labelKr: 'Россия', labelRu: 'Россия' },
  { value: 'tj', labelKr: 'Тажикстан', labelRu: 'Таджикистан' },
  { value: 'other', labelKr: 'Башка', labelRu: 'Другое' },
];

export const MILITARY_STATUS = [
  { value: 'liable', labelKr: 'Аскер милдетүү', labelRu: 'Военнообязанный' },
  { value: 'served', labelKr: 'Аскер кызматын өткөн', labelRu: 'Прошедший военную службу' },
  { value: 'student', labelKr: 'Аскер кызматына чейинки жаш', labelRu: 'Допризывной возраст' },
  { value: 'reserve', labelKr: 'Запаста', labelRu: 'В запасе' },
];
