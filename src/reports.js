export const reportGroups = [
  {
    id: 'logistics',
    label: 'לוגיסטיקה ומתנדבים',
    description: 'כמויות, מסלולים והעמסת חבילות',
    color: '#2563eb',
    reports: [
      { view: 'v_volunteer_distribution_static_stops_statistics_v3_he', label: 'סטטיסטיקת נקודות חלוקה', description: 'תמונת מצב של נקודות החלוקה והמתנדבים' },
      { view: 'v_deliveries_by_building_he_v2', label: 'כמויות לפי בניינים', description: 'כמות וסוג החבילות לכל בניין' },
      { view: 'summary_pacakjage_total_he', label: 'סיכום כלל החבילות', description: 'סך החבילות לפי גודל' },
      { view: 'v_volunteer_distribution_route_v4_he', label: 'מסלול למתנדב', description: 'רשימת המשפחות והכתובות לכל מתנדב' },
      { view: 'v_volunteer_distribution_logistics_summary_v3_he', label: 'סיכום העמסה למתנדבים', description: 'כמה חבילות למסור לכל מתנדב' },
    ],
  },
  {
    id: 'finance',
    label: 'כספים',
    description: 'מזומן וחיובי משלוחים חוזרים',
    color: '#059669',
    reports: [
      { view: 'v_payments_cash_summary_office_v1', label: 'סיכום תשלומי מזומן', description: 'דוח משרד לחיובים ותשלומי מזומן' },
      { view: 'v_payments_autoreturn_summary_office_v2', label: 'סיכום מנויים ומשלוחים חוזרים', description: 'חיובי כל מי ששולח לי – אני שולח לו' },
    ],
  },
  {
    id: 'sensitivity',
    label: 'רגישות לב',
    description: 'חריגים המחייבים תשומת לב של המשרד',
    color: '#e11d48',
    reports: [
      { view: 'v_all_small_package_receivers_he', label: 'מקבלי חבילה קטנה', description: 'בדיקה רגישה לפני סגירת החלוקה' },
      { view: 'v_senders_received_zero', label: 'שלחו ולא קיבלו', description: 'אנשים ששלחו אך לא קיבלו מאף אחד' },
    ],
  },
  {
    id: 'graphics',
    label: 'גרפיקה',
    description: 'נתונים להפקת כרטיסי ברכה',
    color: '#7c3aed',
    reports: [
      { view: 'v_graphics_card_labels_he', label: 'כרטיסי ברכה ומדבקות', description: 'קובץ עבודה לגרפיקה ולהדפסה' },
    ],
  },
]

export const allReports = reportGroups.flatMap((group) =>
  group.reports.map((report) => ({ ...report, group: group.label, groupId: group.id, color: group.color })),
)
