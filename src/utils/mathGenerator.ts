import { MathCategoryId, MathQuestion } from '../types/learning';

export interface MathCategoryMeta {
  id: MathCategoryId;
  title: string;
  shortTitle: string;
  description: string;
  example: string;
}

export const MATH_CATEGORIES: MathCategoryMeta[] = [
  {
    id: 'penjumlahan-belasan',
    title: 'Penjumlahan Belasan',
    shortTitle: 'Tambah Belasan',
    description: 'Menjumlahkan bilangan belasan (11–19) dengan satuan atau belasan.',
    example: '14 + 5 = 19',
  },
  {
    id: 'pengurangan-belasan',
    title: 'Pengurangan Belasan',
    shortTitle: 'Kurang Belasan',
    description: 'Mengurangi bilangan belasan (11–19) dengan satuan atau belasan.',
    example: '18 − 6 = 12',
  },
  {
    id: 'penjumlahan-puluhan',
    title: 'Penjumlahan Puluhan',
    shortTitle: 'Tambah Puluhan',
    description: 'Menjumlahkan bilangan puluhan (20–79) dengan cara bersusun puluhan dan satuan.',
    example: '24 + 35 = 59',
  },
  {
    id: 'pengurangan-puluhan',
    title: 'Pengurangan Puluhan',
    shortTitle: 'Kurang Puluhan',
    description: 'Mengurangi bilangan puluhan (25–95) agar hasil tetap rapi dan tepat.',
    example: '58 − 23 = 35',
  },
  {
    id: 'campuran',
    title: 'Misi Campuran',
    shortTitle: 'Campuran',
    description: 'Gabungan penjumlahan dan pengurangan belasan serta puluhan.',
    example: '15 + 12 · 64 − 21',
  },
];

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function buildBalancedSlots(count: number): number[] {
  const slots: number[] = [];
  while (slots.length < count) {
    const batch = [0, 1, 2, 3];
    for (let i = batch.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [batch[i], batch[j]] = [batch[j], batch[i]];
    }
    // Avoid repeating the exact same letter back-to-back across batch boundaries
    if (slots.length > 0 && batch[0] === slots[slots.length - 1]) {
      [batch[0], batch[1]] = [batch[1], batch[0]];
    }
    slots.push(...batch);
  }
  return slots.slice(0, count);
}

function makeDistractors(answer: number, operator: '+' | '-', a: number, b: number): number[] {
  const candidates = new Set<number>();
  const possibleOffsets = [1, -1, 2, -2, 10, -10, 3, -3, 5, -5, 4, -4];

  // Classic arithmetic slip distractors first
  if (operator === '+' && a >= 10 && b >= 10) {
    const offByTen = answer - 10;
    if (offByTen > 0) candidates.add(offByTen);
    candidates.add(answer + 10);
  }
  if (operator === '-') {
    const offByTen = answer + 10;
    candidates.add(offByTen);
    if (answer - 10 > 0) candidates.add(answer - 10);
  }

  for (const offset of possibleOffsets) {
    if (candidates.size >= 8) break;
    const val = answer + offset;
    if (val >= 0 && val !== answer) {
      candidates.add(val);
    }
  }

  const arr = Array.from(candidates);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, 3);
}

const STORY_TEMPLATES: Record<'+' | '-', string[]> = {
  '+': [
    'Truk damkar membawa {a} ember air, lalu ditambah {b} ember lagi. Berapa total ember air?',
    'Ada {a} selang air di pos merah dan {b} selang baru datang. Jumlah semuanya adalah?',
    'Khalid menyelamatkan {a} kucing pagi ini dan {b} kucing siang ini. Berapa semuanya?',
    'Tangki mobil damkar berisi {a} liter air, lalu diisi {b} liter lagi. Berapa isinya sekarang?',
  ],
  '-': [
    'Ada {a} titik api kecil, lalu {b} titik api sudah dipadamkan. Berapa yang tersisa?',
    'Pos damkar punya {a} helm merah, sebanyak {b} helm sedang dipakai latihan. Sisa helm berapa?',
    'Dari {a} liter air di tangki, sebanyak {b} liter disemprotkan. Berapa liter tersisa?',
    'Ada {a} kotak perlengkapan, sebanyak {b} kotak dibawa ke mobil damkar. Berapa sisanya?',
  ],
};

function buildExplanation(a: number, b: number, operator: '+' | '-', answer: number): string {
  const tensA = Math.floor(a / 10) * 10;
  const onesA = a % 10;
  const tensB = Math.floor(b / 10) * 10;
  const onesB = b % 10;

  if (operator === '+') {
    if (onesA + onesB < 10) {
      return `Pisahkan puluhan dan satuan: (${tensA} + ${tensB}) = ${tensA + tensB}, lalu (${onesA} + ${onesB}) = ${onesA + onesB}. Jadi ${tensA + tensB} + ${onesA + onesB} = ${answer}.`;
    }
    return `Jumlahkan satuan dulu: ${onesA} + ${onesB} = ${onesA + onesB} (tulis ${(onesA + onesB) % 10}, simpan 1 puluhan). Lalu puluhan: ${tensA / 10} + ${tensB / 10} + 1 = ${Math.floor(answer / 10)} puluhan. Hasilnya ${answer}.`;
  }

  if (onesA >= onesB) {
    return `Kurangkan puluhan: ${tensA} − ${tensB} = ${tensA - tensB}. Kurangkan satuan: ${onesA} − ${onesB} = ${onesA - onesB}. Jadi ${tensA - tensB} + ${onesA - onesB} = ${answer}.`;
  }
  return `Karena satuan ${onesA} lebih kecil dari ${onesB}, pinjam 1 puluhan menjadi ${onesA + 10}. Hitung ${onesA + 10} − ${onesB} = ${onesA + 10 - onesB}. Puluhan tersisa ${tensA - 10} − ${tensB} = ${tensA - 10 - tensB}. Hasilnya ${answer}.`;
}

function generatePair(category: Exclude<MathCategoryId, 'campuran'>, idx: number): {
  a: number;
  b: number;
  operator: '+' | '-';
} {
  switch (category) {
    case 'penjumlahan-belasan': {
      const a = randInt(11, 19);
      const b = idx % 3 === 0 ? randInt(11, 18) : randInt(2, 9);
      return { a, b, operator: '+' };
    }
    case 'pengurangan-belasan': {
      const a = randInt(12, 19);
      const b = idx % 3 === 0 ? randInt(10, a - 1) : randInt(2, 9);
      return { a, b: Math.min(b, a - 1), operator: '-' };
    }
    case 'penjumlahan-puluhan': {
      const allowCarry = idx >= 4;
      let a = randInt(20, 68);
      let b = randInt(12, 35);
      if (!allowCarry) {
        const aOnes = randInt(1, 5);
        const bOnes = randInt(1, 9 - aOnes);
        a = randInt(2, 6) * 10 + aOnes;
        b = randInt(1, 3) * 10 + bOnes;
      }
      return { a, b, operator: '+' };
    }
    case 'pengurangan-puluhan': {
      const allowBorrow = idx >= 4;
      let a = randInt(40, 89);
      let b = randInt(12, 39);
      if (!allowBorrow) {
        const aOnes = randInt(4, 9);
        const bOnes = randInt(1, aOnes - 1);
        a = randInt(4, 8) * 10 + aOnes;
        b = randInt(1, 3) * 10 + bOnes;
      } else if (a <= b) {
        a = b + randInt(12, 30);
      }
      return { a, b, operator: '-' };
    }
  }
}

export function generateMathRound(category: MathCategoryId, count = 10): MathQuestion[] {
  const slots = buildBalancedSlots(count);
  const subCategories: Array<Exclude<MathCategoryId, 'campuran'>> = [
    'penjumlahan-belasan',
    'pengurangan-belasan',
    'penjumlahan-puluhan',
    'pengurangan-puluhan',
  ];

  const questions: MathQuestion[] = [];
  const usedSignatures = new Set<string>();

  for (let i = 0; i < count; i++) {
    const actualCat =
      category === 'campuran' ? subCategories[i % subCategories.length] : category;

    let pair = generatePair(actualCat, i);
    let tries = 0;
    while (usedSignatures.has(`${pair.a}${pair.operator}${pair.b}`) && tries < 12) {
      pair = generatePair(actualCat, i);
      tries++;
    }
    usedSignatures.add(`${pair.a}${pair.operator}${pair.b}`);

    const answer = pair.operator === '+' ? pair.a + pair.b : pair.a - pair.b;
    const distractors = makeDistractors(answer, pair.operator, pair.a, pair.b);
    const correctIndex = slots[i];
    const options = [...distractors];
    options.splice(correctIndex, 0, answer);

    const templates = STORY_TEMPLATES[pair.operator];
    const storyContext = templates[i % templates.length]
      .replace('{a}', String(pair.a))
      .replace('{b}', String(pair.b));

    questions.push({
      id: `${actualCat}-${i}-${pair.a}-${pair.b}-${Date.now()}`,
      category: actualCat,
      a: pair.a,
      b: pair.b,
      operator: pair.operator,
      answer,
      options,
      correctIndex,
      explanation: buildExplanation(pair.a, pair.b, pair.operator, answer),
      storyContext,
    });
  }

  return questions;
}
