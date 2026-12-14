/** Lesson levels, in the order the course teaches them */
export const lessonLevels: Record<number, { title: string; desc: string }> = {
  1: { title: "المبتدئ", desc: "الحروف والأرقام والتحيات والألوان والأيام والشهور" },
  2: { title: "الأساسي", desc: "الضمائر وصفات الملكية وفعل يكون وأدوات الاستفهام" },
  3: { title: "المتوسط", desc: "الأفعال الشائعة والاتجاهات وعبارات السفر" },
  4: { title: "المتقدم", desc: "الاجتماعات والمفردات المتخصصة" },
  5: { title: "الخبير", desc: "" },
};

export const trainingLevels: Record<number, string> = {
  1: "مبتدئ",
  2: "متوسط",
  3: "متقدم",
  4: "خبير",
  5: "محترف",
};

export const trainingCategories: Record<string, string> = {
  daily: "الحياة اليومية",
  descriptive: "وصف",
  dialogue: "محادثة",
  workplace: "العمل",
  travel: "السفر",
};
