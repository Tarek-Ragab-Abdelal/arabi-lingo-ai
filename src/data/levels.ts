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

/**
 * Each level has its own notebook divider color. Class names are written out
 * in full so Tailwind keeps them.
 */
export const levelTone: Record<number, { bar: string; text: string; soft: string; ring: string }> = {
  1: { bar: "bg-level-1", text: "text-level-1", soft: "bg-level-1/[0.08]", ring: "ring-level-1/20" },
  2: { bar: "bg-level-2", text: "text-level-2", soft: "bg-level-2/[0.08]", ring: "ring-level-2/20" },
  3: { bar: "bg-level-3", text: "text-level-3", soft: "bg-level-3/[0.08]", ring: "ring-level-3/20" },
  4: { bar: "bg-level-4", text: "text-level-4", soft: "bg-level-4/[0.08]", ring: "ring-level-4/20" },
  5: { bar: "bg-level-5", text: "text-level-5", soft: "bg-level-5/[0.08]", ring: "ring-level-5/20" },
};
