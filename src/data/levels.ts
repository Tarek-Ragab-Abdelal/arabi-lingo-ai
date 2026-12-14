/** Lesson levels, in the order the course teaches them */
export const lessonLevels: Record<number, { title: string; desc: string }> = {
  1: { title: "المبتدئ", desc: "الحروف والأرقام والتحيات، ومفردات البيت والعائلة والطعام والملابس والطقس" },
  2: { title: "الأساسي", desc: "قواعد الجملة: فعل يكون، الأزمنة الأساسية، الجمع، حروف الجر والمقارنة" },
  3: { title: "المتوسط", desc: "مواقف يومية: الاتجاهات والتسوق والمطعم والمواصلات وزيارة الطبيب" },
  4: { title: "المتقدم", desc: "العمل والسفر: الاجتماعات ومقابلات العمل والرسائل والفندق والمطار" },
  5: { title: "الخبير", desc: "الأفعال المركبة والتعابير الاصطلاحية التي يستخدمها المتحدثون يومياً" },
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
