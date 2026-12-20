import { MathQuestion } from '../types';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateSignQuestion(seed: number): MathQuestion {
  const mode = seed % 2;
  if (mode === 0) {
    // ax + b = 0 -> x = -b/a (exact integer), mimicking 3x + 6 = 0
    const a = randInt(2, 6);
    const ans = randInt(2, 7) * (Math.random() < 0.7 ? -1 : 1);
    const b = -a * ans;
    const signB = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
    return {
      id: `math-sign-${Date.now()}-${seed}`,
      category: 'sign',
      categoryLabel: '移项与负号排雷',
      prompt: `解方程：${a}x ${signB} = 0，则 x = ？`,
      answer: String(ans),
      acceptedAnswers: [String(ans), `x=${ans}`, `x = ${ans}`],
      trapNote: '单元四送分题曾把 3x + 6 = 0 移项忘变号选了 x = 2。移项过等号，正负必反转！',
      solutionSteps: [
        `移项，得：${a}x = ${-b}`,
        `系数化为 1，得：x = ${ans}`,
      ],
    };
  } else {
    // -a - b calculation, mimicking -8 - 4 = -12
    const a = randInt(4, 15);
    const b = randInt(3, 14);
    const ans = -a - b;
    return {
      id: `math-sign-${Date.now()}-${seed}`,
      category: 'sign',
      categoryLabel: '移项与负号排雷',
      prompt: `直接计算：-${a} - ${b} = ？`,
      answer: String(ans),
      acceptedAnswers: [String(ans)],
      trapNote: '期中第 17(4) 题算到 -8 - 4 时，最后一步丢了负号写成 12。同号相加，取相同符号！',
      solutionSteps: [
        `两数均为负：-${a} + (-${b})`,
        `取负号并把绝对值相加：-(${a} + ${b}) = ${ans}`,
      ],
    };
  }
}

export function generateCoeffQuestion(seed: number): MathQuestion {
  const mode = seed % 2;
  if (mode === 0) {
    // a*x^2*y + b*x^2*y - c*x^2*y where c is 2-digit (11-18), mimicking -12x^2y -> -1x^2y
    const a = randInt(1, 4);
    const b = randInt(2, 5);
    const c = randInt(11, 18);
    const coeff = a + b - c;
    return {
      id: `math-coeff-${Date.now()}-${seed}`,
      category: 'coeff',
      categoryLabel: '跨行系数与代入',
      prompt: `合并同类项：${a}x²y + ${b}x²y - ${c}x²y = ( ? ) x²y`,
      subPrompt: '只需填写合并后的系数（注意两位数系数别抄漏！）',
      answer: String(coeff),
      acceptedAnswers: [String(coeff)],
      trapNote: '期中第 20 题曾把 -12x²y 跨行抄漏 2 写成 -1x²y。用笔尖逐项点对点核对！',
      solutionSteps: [
        `提取系数：(${a} + ${b} - ${c}) x²y`,
        `计算括号内：${a + b} - ${c} = ${coeff}`,
      ],
    };
  } else {
    // k * a^2 + m * b^3 substitution, mimicking 8a^2 + 2b^3 forgetting *2
    const k = randInt(2, 6);
    const m = randInt(2, 4);
    const aVal = randInt(1, 3);
    const bVal = randInt(2, 3);
    const ans = k * aVal * aVal + m * bVal * bVal * bVal;
    return {
      id: `math-coeff-${Date.now()}-${seed}`,
      category: 'coeff',
      categoryLabel: '跨行系数与代入',
      prompt: `已知 a = ${aVal}，b = ${bVal}，求 ${k}a² + ${m}b³ 的值`,
      subPrompt: '算完乘方后，千万别忘乘前面的系数！',
      answer: String(ans),
      acceptedAnswers: [String(ans)],
      trapNote: '综合练习(5)第 3 题算完 4³=64 后忘了乘前面的系数 2。先算乘方，再乘系数，最后相加！',
      solutionSteps: [
        `先算乘方：a² = ${aVal * aVal}，b³ = ${bVal * bVal * bVal}`,
        `再分别乘系数：${k} × ${aVal * aVal} + ${m} × ${bVal * bVal * bVal} = ${k * aVal * aVal} + ${m * bVal * bVal * bVal}`,
        `相加得：${ans}`,
      ],
    };
  }
}

export function generateDMSQuestion(seed: number): MathQuestion {
  const d1 = randInt(20, 65);
  const m1 = randInt(32, 55);
  const d2 = randInt(15, 55);
  const m2 = randInt(28, 55);
  const totalM = m1 + m2;
  const carry = Math.floor(totalM / 60);
  const remM = totalM % 60;
  const finalD = d1 + d2 + carry;
  return {
    id: `math-dms-${Date.now()}-${seed}`,
    category: 'dms',
    categoryLabel: '度分秒 60 进位',
    prompt: `计算角度加法：${d1}°${m1}' + ${d2}°${m2}' = ？`,
    subPrompt: "按格式输入，如 108°4'（或直接输入 108 4）",
    answer: `${finalD}°${remM}'`,
    acceptedAnswers: [
      `${finalD}°${remM}'`,
      `${finalD}°${remM}′`,
      `${finalD} ${remM}`,
      `${finalD}度${remM}分`,
    ],
    trapNote: "综合练习(5)第 11(3) 题曾把 35°45' + 72°19' 写成 107°64' 忘了进位。满 60' 必须向度进 1！",
    solutionSteps: [
      `分加分：${m1}' + ${m2}' = ${totalM}'`,
      `满 60 进 1：${totalM}' = ${carry}°${remM}'`,
      `度加度再加进位：${d1}° + ${d2}° + ${carry}° = ${finalD}°`,
      `最终结果：${finalD}°${remM}'`,
    ],
  };
}

export function generateFractionEqQuestion(seed: number): MathQuestion {
  // (p/q)x = rhs where x is a clean multiple of q, mimicking (5/3)x = 210 -> x = 126 (not 42!)
  const pairs: [number, number][] = [
    [5, 3],
    [4, 3],
    [5, 2],
    [7, 3],
    [3, 4],
  ];
  const [p, q] = pairs[seed % pairs.length];
  const k = randInt(12, 42);
  const xVal = q * k;
  const rhs = p * k;
  return {
    id: `math-frac-${Date.now()}-${seed}`,
    category: 'fraction_eq',
    categoryLabel: '分数系数方程',
    prompt: `解方程：(${p}/${q})x = ${rhs}，则 x = ？`,
    subPrompt: '两边同乘倒数，别只除以分子忘了乘分母！',
    answer: String(xVal),
    acceptedAnswers: [String(xVal), `x=${xVal}`, `x = ${xVal}`],
    trapNote: '12 月 16 日《余角和补角》第 13(2) 题解 (5/3)x = 210 时只除以 5 忘了乘 3 算成 42，硬丢了第二个解 126°！',
    solutionSteps: [
      `两边同乘 ${p}/${q} 的倒数 ${q}/${p}：x = ${rhs} × (${q}/${p})`,
      `先约分：${rhs} ÷ ${p} = ${k}`,
      `再乘分母 ${q}：${k} × ${q} = ${xVal}`,
    ],
  };
}

export const GEOMETRY_GUIDED_DRILLS: MathQuestion[] = [
  {
    id: 'geo-1',
    category: 'geometry',
    categoryLabel: '几何设元导角规范',
    prompt: '【动角旋转规范推导】已知 ∠AOB = 90°，∠COD = 50°，OM 平分 ∠AOC，ON 平分 ∠BOD（∠COD 在 ∠AOB 外部且 OB 在 ∠AOC 内部）。求证 ∠MON 为定值并求出度数。',
    subPrompt: '禁止写“显然与转动无关”，请用“设元导角”完成下方每一步符号填空：',
    answer: '70°',
    acceptedAnswers: ['70', '70°'],
    trapNote: '专项练习例 5 曾直接写大白话“转动与 ON、OM 无关所以不变”。用设元 α 代数导角，既严谨又能拿满分！',
    guidedBlanks: [
      { before: '解：设 ∠BOC = α，则 ∠AOC = ∠AOB + ∠BOC = ', answer: '90°+α', accepted: ['90°+α', '90+α', '90+a', '90°+a', 'α+90°', 'a+90'], after: '' },
      { before: '因为 OM 平分 ∠AOC，所以 ∠MOC = 1/2 ∠AOC = ', answer: '45°+0.5α', accepted: ['45°+0.5α', '45+0.5α', '45+0.5a', '45°+1/2α', '45+1/2α', '45+1/2a'], after: '' },
      { before: '同理 ∠BOD = ∠COD + ∠BOC = 50° + α，ON 平分 ∠BOD，故 ∠NOB = ', answer: '25°+0.5α', accepted: ['25°+0.5α', '25+0.5α', '25+0.5a', '25°+1/2α', '25+1/2α', '25+1/2a'], after: '' },
      { before: '而 ∠MOB = ∠MOC - ∠BOC = (45° + 0.5α) - α = ', answer: '45°-0.5α', accepted: ['45°-0.5α', '45-0.5α', '45-0.5a', '45°-1/2α', '45-1/2α', '45-1/2a'], after: '' },
      { before: '因此 ∠MON = ∠MOB + ∠NOB = (45° - 0.5α) + (25° + 0.5α) = ', answer: '70°', accepted: ['70°', '70'], after: '（α 恰好消去，为定值！）' },
    ],
    solutionSteps: [
      '第一步：设重叠角 ∠BOC = α',
      '第二步：用含 α 的代数式分别表示两条角平分线分出的半角',
      '第三步：做角的和差，观察 +0.5α 与 -0.5α 完美抵消，严格得出 70°。',
    ],
  },
  {
    id: 'geo-2',
    category: 'geometry',
    categoryLabel: '几何设元导角规范',
    prompt: '【余角补角消元关系】若一个角 α 的补角比另一个角 β 的一半大 70°，用等式表示 β 与 α 的数量关系（消去中间文字，写成 β = ... 的形式）。',
    subPrompt: '不要凭感觉猜 α = 90° - β，老老实实列方程化简！',
    answer: '220°-2α',
    acceptedAnswers: ['220°-2α', '220-2α', '220-2a', '220°-2a', '-2α+220°', '-2a+220'],
    trapNote: '6.3(3) 第 11(2) 题曾凭直觉写错 α 与 β 的数量关系。遇到“探究两角数量关系”，必须列式消元！',
    guidedBlanks: [
      { before: '第一步：角 α 的补角表示为 ', answer: '180°-α', accepted: ['180°-α', '180-α', '180-a', '180°-a'], after: '' },
      { before: '第二步：依题意列等式：180° - α = (1/2)β + ', answer: '70°', accepted: ['70°', '70'], after: '' },
      { before: '第三步：移项得 (1/2)β = ', answer: '110°-α', accepted: ['110°-α', '110-α', '110-a', '110°-a'], after: '' },
      { before: '第四步：两边同乘 2（每一项都乘 2！），得 β = ', answer: '220°-2α', accepted: ['220°-2α', '220-2α', '220-2a', '220°-2a'], after: '' },
    ],
    solutionSteps: [
      '补角 = 180° - α',
      '列方程：180° - α = 0.5β + 70°',
      '移项：0.5β = 110° - α',
      '两边同乘 2：β = 220° - 2α',
    ],
  },
];

export function buildMathDrillSet(): MathQuestion[] {
  const base = Math.floor(Math.random() * 100);
  return [
    generateSignQuestion(base),
    generateSignQuestion(base + 1),
    generateCoeffQuestion(base),
    generateCoeffQuestion(base + 1),
    generateDMSQuestion(base),
    generateFractionEqQuestion(base),
    GEOMETRY_GUIDED_DRILLS[0],
    GEOMETRY_GUIDED_DRILLS[1],
  ];
}
