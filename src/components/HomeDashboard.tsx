import React from 'react';
import {
  Layers,
  Calculator,
  Languages,
  BookOpen,
  BookmarkCheck,
  ChevronRight,
} from 'lucide-react';
import { DailyStats, TabId } from '../types';

interface Props {
  stats: DailyStats;
  dueCount: number;
  totalCards: number;
  onNavigate: (tab: TabId) => void;
}

const SUBJECTS = [
  { name: '语文', score: '81', pct: 81, focus: '概括三要素 · 贴文作答 · 作文破题', status: '首要提分', dot: 'bg-[#FF3B30]' },
  { name: '数学', score: '92', pct: 92, focus: '跨行系数与负号排雷 · 第六章几何导角', status: '保底排雷', dot: 'bg-[#0071E3]' },
  { name: '英语', score: '94.5', pct: 94.5, focus: '动词原形快反 · 介词 at · 典范短语', status: '输出精度', dot: 'bg-[#30B0C7]' },
  { name: '历史', score: '稳健', pct: 88, focus: '材料题圈问划材 · 易混朝代人物', status: '材料规范', dot: 'bg-[#FF9500]' },
  { name: '道法', score: '100', pct: 100, focus: '多材料用全 · 教材黑体采分词', status: '稳定优势', dot: 'bg-[#34C759]' },
  { name: '地理', score: '98', pct: 98, focus: '交卷前 2 分钟查符号格式与算术', status: '绝对优势', dot: 'bg-[#34C759]' },
  { name: '生物', score: '98+', pct: 98, focus: '类群对比表填满 · 结构功能匹配', status: '绝对优势', dot: 'bg-[#34C759]' },
];

export const HomeDashboard: React.FC<Props> = ({ stats, dueCount, totalCards, onNavigate }) => {
  // Daily lightweight goal: 10 actions (e.g., 5 flashcards + 5 drills)
  const totalActions = stats.flashcardsReviewed + stats.mathSolved + stats.englishSolved + stats.chineseCompleted;
  const dailyGoal = 10;
  const pct = Math.min(100, Math.round((totalActions / dailyGoal) * 100));
  const r = 34;
  const circumference = 2 * Math.PI * r;
  const dashOffset = circumference * (1 - pct / 100);

  return (
    <div className="space-y-8">
      {/* Apple Large Title Hero + Activity Ring */}
      <section className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[13px] font-semibold tracking-wide text-[#0071E3]">
            初一上 · 精准巩固
          </p>
          <h1 className="mt-1 text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#1D1D1F] sm:text-[40px]">
            今日专注
          </h1>
          <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-[#6E6E73]">
            每天 5–10 分钟，只修补卷面上真实出现过的失分点，把“会做却丢的分”稳稳拿回来。
          </p>
        </div>

        {/* Apple Fitness-style Focus Ring Card */}
        <div className="apple-card flex items-center gap-5 px-5 py-4 sm:min-w-[280px]">
          <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
            <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
              <circle
                cx="40"
                cy="40"
                r={r}
                fill="none"
                stroke="#F2F2F7"
                strokeWidth="7"
              />
              <circle
                cx="40"
                cy="40"
                r={r}
                fill="none"
                stroke={pct >= 100 ? '#34C759' : '#0071E3'}
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="transition-all duration-700 ease-out"
              />
            </svg>
            <span className="absolute text-[15px] font-bold tabular-nums text-[#1D1D1F]">
              {pct}%
            </span>
          </div>
          <div className="space-y-1">
            <div className="text-[13px] font-semibold text-[#1D1D1F]">今日轻量目标</div>
            <div className="text-[22px] font-bold leading-none tabular-nums text-[#1D1D1F]">
              {totalActions}
              <span className="ml-1 text-[13px] font-normal text-[#86868B]">/ {dailyGoal} 项</span>
            </div>
            <div className="flex items-center gap-2.5 pt-0.5 text-[11px] text-[#6E6E73] tabular-nums">
              <span>闪卡 {stats.flashcardsReviewed}</span>
              <span>·</span>
              <span>微练 {stats.mathSolved + stats.englishSolved}</span>
              <span>·</span>
              <span>语文 {stats.chineseCompleted}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Apple Bento Grid */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {/* Featured Card 1: Flashcards */}
        <button
          onClick={() => onNavigate('flashcards')}
          className="apple-card-interactive group flex flex-col justify-between p-6 text-left lg:col-span-3"
        >
          <div className="flex items-start justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#FF9500]/12 text-[#FF9500]">
              <Layers className="h-5 w-5" />
            </span>
            <span className="rounded-full bg-[#F5F5F7] px-3 py-1 text-[12px] font-medium tabular-nums text-[#6E6E73]">
              待复习 {dueCount} / {totalCards}
            </span>
          </div>
          <div className="mt-6">
            <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
              5 分钟易混闪卡
            </h2>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[#6E6E73]">
              典范 7-4 短语、易吞字母拼写、《狼》《诫子书》实词与汉文帝/孝文帝对比。
            </p>
          </div>
          <div className="mt-5 inline-flex items-center text-[13px] font-semibold text-[#0071E3]">
            开始复习
            <ChevronRight className="ml-0.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </div>
        </button>

        {/* Featured Card 2: Chinese Workbench */}
        <button
          onClick={() => onNavigate('chinese')}
          className="apple-card-interactive group flex flex-col justify-between p-6 text-left lg:col-span-3"
        >
          <div className="flex items-start justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#FF3B30]/10 text-[#FF3B30]">
              <BookOpen className="h-5 w-5" />
            </span>
            <span className="rounded-full bg-[#FF3B30]/10 px-3 py-1 text-[12px] font-semibold text-[#D70015]">
              第一优先级
            </span>
          </div>
          <div className="mt-6">
            <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
              语文概括改写 & 作文破题
            </h2>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[#6E6E73]">
              期中《偷读记》三要素自动核验，搭配 3 分钟“一材多用”作文提纲重构。
            </p>
          </div>
          <div className="mt-5 inline-flex items-center text-[13px] font-semibold text-[#0071E3]">
            进入工作台
            <ChevronRight className="ml-0.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </div>
        </button>

        {/* Card 3: Math */}
        <button
          onClick={() => onNavigate('math')}
          className="apple-card-interactive group flex flex-col justify-between p-6 text-left lg:col-span-2"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-[#0071E3]/10 text-[#0071E3]">
            <Calculator className="h-5 w-5" />
          </span>
          <div className="mt-5">
            <h2 className="text-[17px] font-semibold tracking-[-0.01em] text-[#1D1D1F]">
              数学排雷 & 导角
            </h2>
            <p className="mt-1 text-[13px] leading-relaxed text-[#6E6E73]">
              动态生成系数、负号、度分秒变式，附第六章几何规范推导。
            </p>
          </div>
          <div className="mt-4 inline-flex items-center text-[13px] font-semibold text-[#0071E3]">
            去排雷
            <ChevronRight className="ml-0.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </div>
        </button>

        {/* Card 4: English */}
        <button
          onClick={() => onNavigate('english')}
          className="apple-card-interactive group flex flex-col justify-between p-6 text-left lg:col-span-2"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-[#30B0C7]/12 text-[#007E94]">
            <Languages className="h-5 w-5" />
          </span>
          <div className="mt-5">
            <h2 className="text-[17px] font-semibold tracking-[-0.01em] text-[#1D1D1F]">
              英语输出快反
            </h2>
            <p className="mt-1 text-[13px] leading-relaxed text-[#6E6E73]">
              专打助动词/情态动词还原、时间介词 at 与不可数名词。
            </p>
          </div>
          <div className="mt-4 inline-flex items-center text-[13px] font-semibold text-[#0071E3]">
            去练习
            <ChevronRight className="ml-0.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </div>
        </button>

        {/* Card 5: Bookmarks */}
        <button
          onClick={() => onNavigate('bookmarks')}
          className="apple-card-interactive group flex flex-col justify-between p-6 text-left sm:col-span-2 lg:col-span-2"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-[#1D1D1F]/8 text-[#1D1D1F]">
            <BookmarkCheck className="h-5 w-5" />
          </span>
          <div className="mt-5">
            <h2 className="text-[17px] font-semibold tracking-[-0.01em] text-[#1D1D1F]">
              考场防呆书签
            </h2>
            <p className="mt-1 text-[13px] leading-relaxed text-[#6E6E73]">
              考前逐条勾选热身，支持 A4 一键打印压在书桌角。
            </p>
          </div>
          <div className="mt-4 inline-flex items-center text-[13px] font-semibold text-[#0071E3]">
            打开与打印
            <ChevronRight className="ml-0.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </div>
        </button>
      </section>

      {/* iOS 18 Inset Grouped List: 7-Subject Mastery */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between px-1">
          <h2 className="text-[19px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
            七科画像
          </h2>
          <span className="text-[12px] text-[#86868B]">基于 2026.11 期中与近期作业</span>
        </div>

        <div className="apple-card overflow-hidden divide-y divide-black/[0.05]">
          {SUBJECTS.map((s) => (
            <div
              key={s.name}
              className="flex items-center justify-between gap-4 px-5 py-3.5 sm:px-6"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${s.dot}`} />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[15px] font-semibold text-[#1D1D1F]">{s.name}</span>
                    <span className="text-[12px] text-[#86868B]">{s.status}</span>
                  </div>
                  <p className="truncate text-[13px] text-[#6E6E73]">{s.focus}</p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-4">
                <div className="hidden h-1.5 w-24 overflow-hidden rounded-full bg-[#F2F2F7] sm:block">
                  <div
                    className={`h-full rounded-full ${s.dot}`}
                    style={{ width: `${s.pct}%` }}
                  />
                </div>
                <span className="w-11 text-right text-[15px] font-semibold tabular-nums text-[#1D1D1F]">
                  {s.score}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
